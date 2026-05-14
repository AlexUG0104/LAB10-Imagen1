import { BaseComponent } from "./base-component.js";

const DEFAULT_PERSONA_SRC = "Imagenes/persona.png";

export class PosterPerson extends BaseComponent {
  static get observedAttributes() {
    return ["persona-src"];
  }

  get personSrc() {
    return this.getAttribute("persona-src") || DEFAULT_PERSONA_SRC;
  }

  css() {
    return `
      :host {
        display: block;
        position: absolute;
        bottom: 32px;
        left: 50%;
        transform: translateX(-50%);
        width: 205px;
        animation: subir 1.2s ease;
      }

      .personas {
        width: 100%;
      }

      .personas img {
        width: 100%;
        display: block;
      }

      @keyframes subir {
        from {
          opacity: 0;
          transform: translateY(40px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
  }

  html() {
    return `
      <figure class="personas" part="person">
        <img src="${this.personSrc}" alt="Persona del mural">
      </figure>
    `;
  }
}

customElements.define("poster-person", PosterPerson);
