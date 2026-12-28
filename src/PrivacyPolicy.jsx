import './PrivacyPolicy.css'

function PrivacyPolicy() {
  return (
    <section className="privacy-policy" aria-labelledby="privacy-policy-title">
      <div className="privacy-policy-content">
        <div className="privacy-policy-accent" aria-hidden="true" />
        <h1 id="privacy-policy-title">Privacy Policy</h1>

        <section>
          <h2>1. Data Controller</h2>
          <p>JunctionX Turku ry</p>
          <p>
            Email: <a href="mailto:rafael.raoult@hackjunction.com">rafael.raoult@hackjunction.com</a>
          </p>
        </section>

        <section>
          <h2>2. Cookies and Analytics</h2>
          <p>
            This website does not use cookies, local storage, or any visitor
            tracking or analytics tools. We do not collect, store, or profile
            visitor data for marketing or tracking purposes.
          </p>
        </section>

        <section>
          <h2>3. Technical Server Logs</h2>
          <p>
            This website is hosted on GitHub Pages (GitHub, Inc.). To ensure the
            technical delivery and security of the website, the hosting provider
            processes necessary connection data, such as the visitor&apos;s IP
            address and basic browser metadata, when the page is loaded. This
            processing is based on the legitimate interest to maintain a secure
            and functional website (EU GDPR, Article 6(1)(f)).
          </p>
        </section>

        <section>
          <h2>4. External Links</h2>
          <p>
            This website contains links to external third-party services (such
            as the event registration platform and social media channels). Once
            you follow an external link, the privacy policy and cookie practices
            of that third-party service apply.
          </p>
        </section>

        <section>
          <h2>5. Your Rights</h2>
          <p>
            Because we do not collect or store identifiable personal data in our
            own systems, we cannot identify individual visitors to this website.
            If you have any questions regarding privacy, please contact us via
            the email address provided above.
          </p>
        </section>
      </div>
    </section>
  )
}

export default PrivacyPolicy
