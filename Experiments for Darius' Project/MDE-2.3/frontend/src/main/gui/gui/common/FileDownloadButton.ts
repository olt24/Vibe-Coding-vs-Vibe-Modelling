/* Browser file access (PLAN.md "File download and upload"): there is no Java HWC for this component. */
import { Component, OnDestroy } from '@angular/core';
import { FileDownloadButtonComponent, config } from 'gui/common/FileDownloadButtonComponent';

@Component({
  standalone: true,
  imports: [...config.imports],
  selector: config.selector,
  templateUrl: config.templateUrl,
  styles: config.styles,
  styleUrls: [...config.styleUrls]
})
export class FileDownloadButton extends FileDownloadButtonComponent implements OnDestroy {

  /** Downloads the content under the file name, through a link that exists only for the click. */
  public download(): (event: void) => void {
    return () => {
      const url = URL.createObjectURL(new Blob([this.getContent()], { type: 'application/octet-stream' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = this.getFileName();
      document.body.appendChild(link);
      link.click();
      link.remove();
      // after the browser has taken the download over
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }
}
