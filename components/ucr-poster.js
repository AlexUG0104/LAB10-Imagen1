import { BaseComponent } from "./base-component.js";

export class UCRPoster extends BaseComponent {
  css() {
    return `
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        width: 100%;
        --poster-bg-1: #d7b36a;
        --poster-bg-2: #e4c27e;
        --poster-border: #3b3b3b;
        --poster-blue: #63b5ff;
        --poster-white: #f4f0df;
        --poster-purple: #9c4bd6;
        --poster-text: #7b5cff;
        --poster-width: 320px;
        --poster-height: 620px;
      }
    `;
  }

  html() {
    return `
      <poster-layout part="poster">
        <slot name="title"></slot>
        <slot name="message"></slot>
        <slot name="qr"></slot>
        <slot name="person"></slot>
        <slot name="footer"></slot>
        <slot name="extra"></slot>
      </poster-layout>
    `;
  }
}

customElements.define("ucr-poster", UCRPoster);
