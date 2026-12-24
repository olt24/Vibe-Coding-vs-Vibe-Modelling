/* (c) https://github.com/MontiCore/monticore */

import { Component } from '@angular/core';
import { config, FileDownloadButtonComponent } from 'gui/common/FileDownloadButtonComponent';

/** MontiGem has no component for files; this one works with the browser's own means. */
@Component({
  standalone: true,
  imports: [...config.imports],
  selector: config.selector,
  templateUrl: './FileDownloadButton.html',
  styleUrls: ['./FileDownloadButton.scss'],
})
export class FileDownloadButton extends FileDownloadButtonComponent {
  private mediaType(): string {
    return this.getFileName().endsWith('.csv') ? 'text/csv' : 'application/json';
  }

  download(): void {
    // nothing to offer while the content is still on its way
    if (!this.getContent()) {
      return;
    }
    const url = URL.createObjectURL(new Blob([this.getContent()], { type: this.mediaType() + ';charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = this.getFileName();
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
}
