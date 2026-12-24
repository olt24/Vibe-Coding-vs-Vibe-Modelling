/* (c) https://github.com/MontiCore/monticore */

import { Component } from '@angular/core';
import { config, FileUploadButtonComponent } from 'gui/common/FileUploadButtonComponent';

/** MontiGem has no component for files; this one works with the browser's own means. */
@Component({
  standalone: true,
  imports: [...config.imports],
  selector: config.selector,
  templateUrl: './FileUploadButton.html',
  styleUrls: ['./FileUploadButton.scss'],
})
export class FileUploadButton extends FileUploadButtonComponent {
  picked(event: Event): void {
    const chooser = event.target as HTMLInputElement;
    const file = chooser.files && chooser.files[0];
    if (!file) {
      return;
    }
    file.text().then(text => this.fileRead.emit(text));
    // so that picking the same file again is noticed
    chooser.value = '';
  }
}
