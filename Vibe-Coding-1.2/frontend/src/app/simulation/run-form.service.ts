import { Injectable } from '@angular/core';

import { createRunForm } from './run-form';

/** Owns the parameter form, so that what was entered, valid or not, stays while the user moves around. */
@Injectable({ providedIn: 'root' })
export class RunFormService {
  readonly form = createRunForm();
}
