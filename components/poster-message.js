import { BaseComponent } from "./base-component.js";

const DEFAULT_FRASE = "El respeto no se negocia";
const DEFAULT_RESALTADO = "¡Pará ya de acosar!";

export class PosterMessage extends BaseComponent {
  static get observedAttributes() {
    return ["frase", "resaltado"];
  }

  get message() {
    return this.getAttribute("frase") || DEFAULT_FRASE;
  }

  get highlight() {
    return this.getAttribute("resaltado") || DEFAULT_RESALTADO;
  }

  css() {
    return `
      :host {
        display: block;
        width: 100%;
        position: absolute;
        top: 200px;
        text-align: center;
        color: var(--poster-text, #8d6db4);
        padding: 0 18px;
        animation: aparecer 1.3s ease;
      }

      .frase p {
        font-size: 1rem;
        line-height: 1.3;
        transition: color 0.35s ease, transform 0.35s ease;
        cursor: pointer;
        margin: 0;
      }

      .frase p:hover {
        color: #5b21b6;
        transform: scale(1.03);
      }

      .resaltado {
        font-weight: 800;
        font-size: 1.25rem;
      }

      @keyframes aparecer {
        from { opacity: 0; }
        to { opacity: 1; }
      }
    `;
  }

  html() {
    return `
      <section class="frase" part="message">
        <p>${this.message}</p>
        <p class="resaltado">${this.highlight}</p>
      </section>
    `;
  }
}

customElements.define("poster-message", PosterMessage);
