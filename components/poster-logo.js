import { BaseComponent } from "./base-component.js";

const DEFAULT_LOGO_SRC = "Imagenes/logo-ucr.png";

export class PosterLogo extends BaseComponent {
  static get observedAttributes() {
    return ["logo-src"];
  }

  get logoSrc() {
    return this.getAttribute("logo-src") || DEFAULT_LOGO_SRC;
  }

  css() {
    return `
      :host {
        display: block;
        position: absolute;
        bottom: 5px;
        left: 50%;
        transform: translateX(-50%);
        width: 70px;
        z-index: 10;
      }

      .logo-ucr {
        width: 100%;
      }

      .logo-ucr img {
        width: 100%;
        display: block;
        opacity: 0.95;
        transition: transform 0.35s ease, opacity 0.35s ease;
      }

      .logo-ucr img:hover {
        transform: scale(1.08);
        opacity: 1;
      }
    `;
  }

  html() {
    return `
      <div class="logo-ucr" part="logo">
        <img src="${this.logoSrc}" alt="Logo UCR">
      </div>
    `;
  }
}

customElements.define("poster-logo", PosterLogo);
