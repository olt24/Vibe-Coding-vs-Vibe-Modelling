import { FileDownloadButtonComponent, config } from 'gui/common/FileDownloadButtonComponent';
import { Component } from '@angular/core';

/**
 * A button that downloads its content as a file of the given name (SRS SIM-8). The browser's
 * Blob and a temporary link do the work, which JSweet-safe Java cannot.
 */
@Component({
  standalone: true,
  imports: [...config.imports],
  selector: config.selector,
  templateUrl: config.templateUrl,
  styles: config.styles,
  styleUrls: config.styleUrls
})
export class FileDownloadButton extends FileDownloadButtonComponent {

  public override download(): (p1: void) => void {
    return () => {
      const blob = new Blob([this.getContent() ?? ''], { type: this.getContentType() || 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = this.getFileName() || 'file';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      // the download has started once click() returned; the URL is released afterwards
      setTimeout(() => URL.revokeObjectURL(url), 0);
    };
  }
}
