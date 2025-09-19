console.log('>>>>>>> VineriSeara!!!!!!!!!!!');

class VineriSeara extends HTMLElement {
  constructor() {
    super();
    console.log('>>>>>>> VineriSeara constructor');
  }

  static get observedAttributes() {
    return ["message"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    console.log('>>>>>>>', oldValue);
    console.log('>>>>>>>', newValue);
    if (name === "message") {
      this.textContent = newValue;
    }
  }

  connectedCallback() {
    console.log("Custom element added to page.");
     // Create a shadow root
//     const shadow = this.attachShadow({ mode: "open" });
//
//     // Create some CSS to apply to the shadow dom
//     const style = document.createElement("style");
//     console.log(style.isConnected);
//
//     style.textContent = `
//       :host {
//         background: lime;
//       }
//     `;
//
//     shadow.appendChild(style);
  }

  disconnectedCallback() {
    console.log("Custom element removed from page.");
  }

}

export default VineriSeara;
