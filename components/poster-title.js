import { BaseComponent } from "./base-component.js";

const DEFAULT_TITLE_1 = "LA SEDE";
const DEFAULT_TITLE_2 = "TE";
const DEFAULT_TITLE_3 = "ACOMPAÑA";
const DEFAULT_SIGN = "!";

export class PosterTitle extends BaseComponent {
  static get observedAttributes() {
    return ["titulo-linea-1", "titulo-linea-2", "titulo-linea-3", "signo"];
  }

  get titleLine1() {
    return this.getAttribute("titulo-linea-1") || DEFAULT_TITLE_1;
  }

  get titleLine2() {
    return this.getAttribute("titulo-linea-2") || DEFAULT_TITLE_2;
  }

  get titleLine3() {
    return this.getAttribute("titulo-linea-3") || DEFAULT_TITLE_3;
  }

  get sign() {
    return this.getAttribute("signo") || DEFAULT_SIGN;
  }

  css() {
    return `
      :host {
        display: block;
        width: 100%;
        animation: bajar 1s ease;
      }

      .titulo {
        position: absolute;
        top: 38px;
        left: 50%;
        transform: translateX(-50%);
        width: 220px;
        text-align: left;
      }

      .linea {
        display: inline-block;
        font-weight: 800;
        color: white;
        padding: 5px 9px;
        margin-bottom: 5px;
        font-size: 0.95rem;
        line-height: 1;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        transition: background-color 0.35s ease, color 0.35s ease, transform 0.35s ease;
        cursor: pointer;
      }

      .linea:hover {
        transform: scale(1.06);
      }

      .linea-azul {
        background: var(--poster-blue, #63b5ff);
        margin-left: 20px;
      }

      .linea-azul:hover {
        background: #1d4ed8;
        color: #ffffff;
      }

      .linea-blanca {
        background: var(--poster-white, #f4f0df);
        color: #8d944d;
        margin-left: 6px;
        transform: rotate(-8deg);
      }

      .linea-blanca:hover {
        background: #d9f99d;
        color: #365314;
      }

      .linea-morada {
        background: var(--poster-purple, #9c4bd6);
        margin-left: 16px;
      }

      .linea-morada:hover {
        background: #6d28d9;
        color: #ffffff;
      }

      .signo {
        position: absolute;
        right: -2px;
        top: 10px;
        font-size: 2.6rem;
        font-weight: 900;
        color: var(--poster-text, #7b5cff);
        transform: rotate(10deg);
        animation: flotar 2.5s ease-in-out infinite;
        transition: color 0.35s ease, transform 0.35s ease;
        cursor: pointer;
      }

      .signo:hover {
        color: #ec4899;
        transform: rotate(10deg) scale(1.12);
      }

      @keyframes bajar {
        from {
          opacity: 0;
          transform: translateY(-25px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes flotar {
        0%, 100% {
          transform: rotate(10deg) translateY(0);
        }
        50% {
          transform: rotate(10deg) translateY(-6px);
        }
      }
    `;
  }

  html() {
    return `
      <header class="titulo" part="title">
        <span class="linea linea-azul">${this.titleLine1}</span>
        <span class="linea linea-blanca">${this.titleLine2}</span>
        <span class="linea linea-morada">${this.titleLine3}</span>
        <span class="signo">${this.sign}</span>
      </header>
    `;
  }
}

customElements.define("poster-title", PosterTitle);
