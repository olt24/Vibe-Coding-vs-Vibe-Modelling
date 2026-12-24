import { FileUploadButtonComponent, config } from 'gui/common/FileUploadButtonComponent';
import { Component } from '@angular/core';

/**
 * A button that lets the user pick a file and hands its text to the event fileRead (SRS
 * SIM-9). A file input that is not part of the page is opened and read by the browser.
 */
@Component({
  standalone: true,
  imports: [...config.imports],
  selector: config.selector,
  templateUrl: config.templateUrl,
  styles: config.styles,
  styleUrls: config.styleUrls
})
export class FileUploadButton extends FileUploadButtonComponent {

  public override pickFile(): (p1: void) => void {
    return () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.style.display = 'none';
      input.addEventListener('change', () => {
        const file = input.files && input.files.length > 0 ? input.files[0] : null;
        if (file != null) {
          file.text().then(text => this.handOn(text)).catch(() => this.handOn(''));
        }
        input.remove();
      });
      document.body.appendChild(input);
      input.click();
    };
  }

  /** The text of the picked file goes to the page's event: a MontiGem consumer, called with accept. */
  private handOn(text: string): void {
    const target: any = this.getFileRead();
    if (target == null) {
      return;
    }
    if (typeof target === 'function') {
      target(text);
    } else {
      target.accept(text);
    }
  }
}
