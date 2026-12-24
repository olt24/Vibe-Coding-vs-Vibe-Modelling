/* Browser file access (PLAN.md "File download and upload"): there is no Java HWC for this component. */
import { Component, OnDestroy } from '@angular/core';
import { FileUploadButtonComponent, config } from 'gui/common/FileUploadButtonComponent';

@Component({
  standalone: true,
  imports: [...config.imports],
  selector: config.selector,
  templateUrl: config.templateUrl,
  styles: config.styles,
  styleUrls: [...config.styleUrls]
})
export class FileUploadButton extends FileUploadButtonComponent implements OnDestroy {

  private input: HTMLInputElement | null = null;

  /**
   * Asks the browser for a file and passes its text on. Every pick gets an input of its own, so that
   * picking the same file again counts as a pick.
   */
  public pickFile(): (event: void) => void {
    return () => {
      this.discardInput();
      const input = document.createElement('input');
      input.type = 'file';
      input.className = 'fileUploadInput';
      input.style.display = 'none';
      input.addEventListener('change', async () => {
        const file = input.files?.[0];
        this.discardInput();
        if (file) {
          const text = await file.text();
          this.getFileRead()(text);
        }
      });
      this.input = input;
      document.body.appendChild(input);
      input.click();
    };
  }

  public override ngOnDestroy(): void {
    this.discardInput();
    super.ngOnDestroy();
  }

  private discardInput(): void {
    this.input?.remove();
    this.input = null;
  }
}
