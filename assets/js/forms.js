(() => {
  // ============================================================
  // FORM HANDLERS — accelerator-x.ai
  // ============================================================
  // All form submissions on the site go through this file.
  // No inline scripts. No exceptions.
  //
  // Lead capture  (#lead-form)         → POST /api/lead-capture
  //                                    → Airtable + Slack #website-leads
  //
  // Newsletter    (#newsletter-form)   → POST /api/newsletter-subscribe
  //                                    → Brevo list #9 + Slack #website-leads
  //
  // Both endpoints are rate limited at the Netlify edge (#123): 10 submissions per IP per
  // 3 minutes. A 429 gets its own message instead of the generic failure copy.
  //
  // Both handlers are independent — either can exist on a page without the other.
  // ============================================================

  const isSubmitting = new WeakMap();

  // Analytics — fire-and-forget. PostHog is init-deferred and off outside the live site
  // (see analytics.js), so capture() may not exist; guarding on existence is enough.
  // Never pass PII (name/email/company) in properties — only non-identifying context.
  const track = (event, props = {}) => {
    try {
      if (window.posthog && typeof window.posthog.capture === 'function') {
        window.posthog.capture(event, { page: window.location.pathname, ...props });
      }
    } catch (_) { /* analytics must never break a form */ }
  };

  // A fixed category, never the error text: that can echo what the visitor typed.
  const failureReason = (err) => {
    if (err.rateLimited) return 'rate_limited';
    // fetch() rejects with a TypeError when the request got no answer at all.
    return err instanceof TypeError ? 'network' : 'server';
  };

  // Where this visit came from, sent with an enquiry: what the address and referrer say,
  // since nothing is stored (analytics.js keeps utm_ tags on our own links). Values are cut
  // short so a long referrer cannot push the request over the size limit. cohort-apply.js
  // uses it too.
  const clip = (value) => (value || '').slice(0, 200);
  const sourceFromPage = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      page: clip(window.location.pathname),
      utm_source: clip(params.get('utm_source')),
      utm_medium: clip(params.get('utm_medium')),
      utm_campaign: clip(params.get('utm_campaign')),
      referrer: clip(document.referrer)
    };
  };
  window.axSourceFromPage = sourceFromPage;

  const setSubmitState = (btn, { disabled, label }) => {
    if (!btn) return;
    btn.disabled = disabled;
    btn.classList.toggle('opacity-70', disabled);
    if (label) btn.textContent = label;
  };

  // Edge rate limit (#123): Netlify answers 429 with a platform body, not our JSON, so it
  // must be recognised before res.json(). Shown instead of the generic failure copy.
  const RATE_LIMITED_MESSAGE = 'You have sent a few requests in a short time. Please wait a few minutes and try again, or email us at info@accelerator-x.ai';

  const rejectIfRateLimited = (res) => {
    if (res.status === 429) {
      const err = new Error('Rate limited');
      err.rateLimited = true;
      throw err;
    }
    return res;
  };

  const showError = (el, message) => {
    if (!el) return;
    if (message) el.textContent = message;
    el.classList.remove('hidden');
  };

  const clearError = (el) => {
    if (!el) return;
    el.textContent = '';
    el.classList.add('hidden');
  };

  // ── Lead capture ─────────────────────────────────────────────────────────

  const leadForms = Array.from(document.querySelectorAll('[data-lead-form], #lead-form'));

  leadForms.forEach((leadForm) => {
    const leadSuccess = document.getElementById(leadForm.dataset.successId || 'form-success');
    const leadError = document.getElementById(leadForm.dataset.errorId || 'form-error');
    const leadSource = leadForm.dataset.source || 'apply_form';

    // Funnel step: apply_form_start — fires once when the user first engages the form.
    let started = false;
    leadForm.addEventListener('focusin', () => {
      if (started) return;
      started = true;
      track('apply_form_start', { location: leadSource });
    }, { once: false });

    const showLeadSuccess = () => {
      leadForm.classList.add('hidden');
      if (!leadSuccess) return;
      leadSuccess.classList.remove('hidden');
      leadSuccess.classList.add('is-visible');
      // Hiding a long form shortens the page under the visitor, which on a phone leaves the
      // thank-you above the screen: they see the footer and cannot tell it was sent.
      const box = leadSuccess.getBoundingClientRect();
      if (box.top < 80 || box.bottom > window.innerHeight) leadSuccess.scrollIntoView({ block: 'center' });
      const icon = leadSuccess.querySelector('.material-symbols-outlined');
      if (icon) {
        icon.animate(
          [
            { transform: 'scale(0.9)', opacity: 0.2 },
            { transform: 'scale(1.05)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 },
          ],
          { duration: 300, easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)' }
        );
      }
    };

    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmitting.get(leadForm)) return;

      // Form carries `novalidate` (suppresses the browser's implicit validate-on-submit)
      // so custom JS controls exactly when validation runs: without this call every
      // `required` attribute in the markup would be decorative.
      if (!leadForm.checkValidity()) {
        leadForm.reportValidity();
        return;
      }

      isSubmitting.set(leadForm, true);
      clearError(leadError);

      const btn          = leadForm.querySelector('button[type="submit"]');
      const originalLabel = btn ? btn.textContent : '';
      setSubmitState(btn, { disabled: true, label: 'Sending…' });

      const formData = new FormData(leadForm);
      const payload = {
        'form-name': formData.get('form-name') || 'lead-capture-form',
        name: formData.get('name'),
        email: formData.get('email'),
        company: formData.get('company'),
        // website, role, timeline and interest are no longer on the form (#222); they post
        // as empty strings so the payload shape stays stable for lead-capture.js.
        website: formData.get('website') || '',
        role: formData.get('role') || '',
        timeline: formData.get('timeline') || '',
        problem: formData.get('problem') || '',
        interest: formData.get('interest') || leadForm.dataset.interest || '',
        source: formData.get('source') || leadForm.dataset.source || '',
        traffic: sourceFromPage(),
        _honeypot: formData.get('_honeypot') || '',
        consent_given: formData.get('consent_given') === 'true',
        consent_timestamp: new Date().toISOString()
      };

      fetch('/api/lead-capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then(rejectIfRateLimited)
        .then((res) => res.json())
        .then((data) => {
          if (data.error) throw new Error(data.error);
          // The function answers 200 {skipped} when it drops a submission (blank required field,
          // malformed email). Only 'spam' (the honeypot) is deliberately silent; anything else
          // must not show "Thanks", or the visitor believes a message was sent that was not.
          if (data.skipped && data.skipped !== 'spam') throw new Error(`Submission skipped: ${data.skipped}`);
          // Conversion event: where the form lives, nothing the visitor typed.
          track('apply_form_submit', { location: leadSource });
          showLeadSuccess();
        })
        .catch((err) => {
          console.error('Lead form error:', err);
          track('form_error', { form: 'contact', location: leadSource, reason: failureReason(err) });
          // info@ is the consolidated public contact route (B5, 2026-07-13) — hello@ exists
          // but is unmonitored as a published channel. The {{site:INFO_EMAIL}} token can't
          // reach here: token resolution runs on templates only, not assets/js.
          showError(leadError, err.rateLimited
            ? RATE_LIMITED_MESSAGE
            : 'Something went wrong sending your message. Please try again, or email us at info@accelerator-x.ai');
          setSubmitState(btn, { disabled: false, label: originalLabel });
        })
        .finally(() => {
          isSubmitting.set(leadForm, false);
        });
    });
  });

  // ── Newsletter signup ─────────────────────────────────────────────────────
  // One handler for every NewsletterSignup instance (the footer band on all pages,
  // plus an in-page band on content pages). Binds by class and resolves status nodes
  // relative to each form, so a page can carry more than one with no duplicate IDs.
  // The component uses the native `hidden` attribute for form/status visibility.

  const setHidden = (el, hidden) => {
    if (!el) return;
    if (hidden) el.setAttribute('hidden', '');
    else el.removeAttribute('hidden');
  };

  const newsletterForms = Array.from(document.querySelectorAll('form.js-newsletter-form'));

  newsletterForms.forEach((form) => {
    const scope   = form.closest('.ax-newsletter') || form.parentElement;
    const success = scope ? scope.querySelector('.ax-newsletter__status--success') : null;
    const error   = scope ? scope.querySelector('.ax-newsletter__status--error') : null;
    let defaultErrorText = null;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmitting.get(form)) return;

      // Every NewsletterSignup instance carries `novalidate` (same rationale as the
      // lead form above), so `required` + type="email" never ran on their own — an
      // empty or malformed email dead-ended the submit silently: no bubble, no status
      // node, nothing. Same fix as the lead form: run the native constraint check
      // explicitly before doing anything else.
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const emailInput    = form.querySelector('input[type="email"]');
      const email         = emailInput ? emailInput.value.trim() : '';
      const btn           = form.querySelector('button[type="submit"]');
      const originalLabel = btn ? btn.textContent : '';

      isSubmitting.set(form, true);
      setHidden(error, true);
      setSubmitState(btn, { disabled: true, label: 'Subscribing…' });

      fetch('/api/newsletter-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: form.dataset.newsletterSource || 'newsletter_form' }),
      })
        .then(rejectIfRateLimited)
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            track('newsletter_subscribe', { location: form.dataset.newsletterSource || 'newsletter_form' });
            setHidden(form, true);
            setHidden(success, false);
          } else {
            throw new Error(data.error || 'Unknown error');
          }
        })
        .catch((err) => {
          console.error('Newsletter form error:', err);
          track('form_error', { form: 'newsletter', location: form.dataset.newsletterSource || 'newsletter_form', reason: failureReason(err) });
          setSubmitState(btn, { disabled: false, label: originalLabel });
          // Keep the template's own failure copy as the default; only a 429 swaps it.
          const errorText = error ? (error.querySelector('p') || error) : null;
          if (errorText) {
            if (defaultErrorText === null) defaultErrorText = errorText.textContent;
            errorText.textContent = err.rateLimited ? RATE_LIMITED_MESSAGE : defaultErrorText;
          }
          setHidden(error, false);
        })
        .finally(() => {
          isSubmitting.set(form, false);
        });
    });
  });
})();
