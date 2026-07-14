import { BaseRenderer } from "./BaseRenderer";

export class HTMLRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    return `  <h${level}>${this.escape(text)}</h${level}>\n\n`;
  }

  renderParagraph(text: string): string {
    return `  <p>${this.escape(text)}</p>\n\n`;
  }

  renderList(items: string[]): string {
    const listItems = items.map((item) => `    <li>${this.escape(item)}</li>`).join("\n");
    return `  <ul>\n${listItems}\n  </ul>\n\n`;
  }

  wrapDocument(content: string): string {
    return (
      `<!DOCTYPE html>\n<html>\n\n` +
      `<head>\n` +
      `  <meta charset="UTF-8">\n` +
      `  <title>Document</title>\n` +
      `  <style>\n` +
      `    body {\n` +
      `      font-family: Arial, sans-serif;\n` +
      `      max-width: 800px;\n` +
      `      margin: 0 auto;\n` +
      `      padding: 20px;\n` +
      `      line-height: 1.6;\n` +
      `    }\n\n` +
      `    h2 {\n` +
      `      color: #2c3e50;\n` +
      `      margin-top: 2em;\n` +
      `    }\n\n` +
      `    ul {\n` +
      `      list-style-type: disc;\n` +
      `      padding-left: 2em;\n` +
      `    }\n` +
      `  </style>\n` +
      `</head>\n\n` +
      `<body>\n` +
      `${content.trimEnd()}\n` +
      `</body>\n\n` +
      `</html>`
    );
  }
}
