export class BaseComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  html() {
    return "";
  }

  css() {
    return "";
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>${this.css()}</style>
      ${this.html()}
    `;
  }
}
