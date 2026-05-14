import { BaseComponent } from "./base-component.js";

const DEFAULT_TEXTO_QR = "Si necesitas ayuda escanea este QR";
const DEFAULT_QR_SRC = "Imagenes/qr.png";

export class PosterQR extends BaseComponent {
  static get observedAttributes() {
    return ["texto-qr", "qr-src"];
  }

  get qrText() {
    return this.getAttribute("texto-qr") || DEFAULT_TEXTO_QR;
  }

  get qrSrc() {
    return this.getAttribute("qr-src") || DEFAULT_QR_SRC;
  }

  css() {
    return `
      :host {
        display: block;
        width: 100%;
        position: absolute;
        top: 295px;
        animation: aparecer 1.6s ease;
      }

      .codigo {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .texto-qr {
        font-size: 0.82rem;
        color: var(--poster-text, #5a2ea6);
        font-weight: 600;
        text-align: center;
        animation: flotarTexto 2.5s ease-in-out infinite;
        transition: color 0.35s ease, transform 0.35s ease;
        cursor: pointer;
        margin: 0;
      }

      .texto-qr:hover {
        color: #2563eb;
        transform: scale(1.05);
      }

      .qr {
        width: 62px;
        height: 62px;
        object-fit: cover;
        border: 4px solid white;
        border-radius: 6px;
        animation: pulso 1.5s infinite;
      }

      @keyframes aparecer {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes flotarTexto {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-4px); }
      }

      @keyframes pulso {
        0% { transform: scale(1); }
        50% { transform: scale(1.15); }
        100% { transform: scale(1); }
      }
    `;
  }

  html() {
    return `
      <section class="codigo" part="qr">
        <p class="texto-qr">${this.qrText}</p>
        <img src="${this.qrSrc}" alt="QR ayuda" class="qr">
      </section>
    `;
  }
}

customElements.define("poster-qr", PosterQR);
