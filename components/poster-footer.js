import { BaseComponent } from "./base-component.js";

export class PosterFooter extends BaseComponent {
  css() {
    return `
      :host {
        display: block;
        width: 100%;
        position: absolute;
        bottom: 0;
        height: 50px;
      }
    `;
  }

  html() {
    return `
      <footer part="footer">
        <slot></slot>
      </footer>
    `;
  }
}

customElements.define("poster-footer", PosterFooter);
