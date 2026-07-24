import wechatQr from "../assets/wechat-qr.png";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2 className="section__heading contact__heading">
        Book your free trial lesson today — at my place or yours!
      </h2>

      <div className="contact__row">
        <div className="contact__details">
          <a className="contact__line" href="mailto:ethanycz@gmail.com">
            <svg
              className="contact__icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 5.5h18v13H3v-13Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M3.5 6l8.5 7 8.5-7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            ethanycz@gmail.com
          </a>

          <a className="contact__line" href="tel:0479057618">
            <svg
              className="contact__icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5 3.5c1.2-.4 2.4-.6 3-.4.6.2 1.7 2.4 1.9 3 .2.6-.6 1.4-1.1 1.9-.5.5-.6.8-.3 1.4a13 13 0 0 0 5.1 5.1c.6.3.9.2 1.4-.3.5-.5 1.3-1.3 1.9-1.1.6.2 2.8 1.3 3 1.9.2.6 0 1.8-.4 3-.4 1-2.5 1.6-3.6 1.4-3.6-.7-7.4-3.9-9.4-6.9C4.5 10 3.7 6.7 4.4 5.1 4.6 4 4.6 4 5 3.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            0479 057 618
          </a>
        </div>

        <div className="contact__wechat">
          <img src={wechatQr} alt="WeChat QR code for Ethan Zhang" />
          <p>Scan to connect on WeChat</p>
        </div>
      </div>
    </section>
  );
}
