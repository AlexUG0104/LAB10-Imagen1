import { BaseComponent } from "./base-component.js";

export class PosterLayout extends BaseComponent {
  css() {
    return `
      :host {
        display: block;
        width: var(--poster-width, 320px);
        height: var(--poster-height, 620px);
        background: linear-gradient(to bottom, var(--poster-bg-1, #d7b36a), var(--poster-bg-2, #e4c27e));
        border: 8px solid var(--poster-border, #3b3b3b);
        position: relative;
        overflow: hidden;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
        margin: auto;
      }

      main {
        width: 100%;
        height: 100%;
        position: relative;
      }
    `;
  }

  html() {
    return `
      <main part="poster">
        <slot></slot>
      </main>
    `;
  }
}

customElements.define("poster-layout", PosterLayout);
