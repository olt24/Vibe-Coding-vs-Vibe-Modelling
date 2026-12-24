import { HttpTestingController, TestRequest } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { LiveDataService } from '../core/live-data.service';
import { FakeSocket, run } from '../core/testing';
import { RunImportComponent } from './run-import.component';

describe('RunImportComponent', () => {
  let fixture: ComponentFixture<RunImportComponent>;
  let element: HTMLElement;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [...new FakeSocket().providers(), provideNoopAnimations()] });
    fixture = TestBed.createComponent(RunImportComponent);
    element = fixture.nativeElement;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  const picker = () => element.querySelector<HTMLInputElement>('input[type="file"]')!;
  const button = () => element.querySelector('button')!;

  function pick(content: string, name = 'night.json'): void {
    const files = new DataTransfer();
    files.items.add(new File([content], name, { type: 'application/json' }));
    picker().files = files.files;
    picker().dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  /** The request is sent once the browser has read the file. */
  async function sent(): Promise<TestRequest> {
    for (let attempt = 0; attempt < 200; attempt++) {
      const [request] = http.match('/api/simulations/import');
      if (request) {
        return request;
      }
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    throw new Error('no import was sent');
  }

  it('sends the content of the picked file unchanged and adds the started run', async () => {
    const content = '{ "simulationName": "Förderband",\r\n  "unknown": 1 }';

    pick(content);
    const request = await sent();

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toBe(content);
    expect(request.request.headers.get('Content-Type')).toBe('application/json');
    expect(button().disabled).toBeTrue();
    request.flush(run({ simulationId: 8, name: 'Förderband' }));
    fixture.detectChanges();

    expect(element.querySelector('[role="status"]')!.textContent).toContain('Started run 8, "Förderband"');
    expect(button().disabled).toBeFalse();
    let known: number[] = [];
    TestBed.inject(LiveDataService).runs$.subscribe(runs => (known = runs!.map(each => each.simulationId)));
    expect(known).toEqual([8]);
  });

  it('shows why a file was refused, and takes the same file again', async () => {
    pick('x');
    (await sent()).flush({ message: 'The file is not valid JSON' }, { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();

    expect(element.querySelector('[role="alert"]')!.textContent).toContain(
      'night.json was not imported: The file is not valid JSON'
    );
    expect(picker().value).toBe('');

    pick('x');
    (await sent()).error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(element.querySelector('[role="alert"]')!.textContent).toContain('did not answer');
  });

  it('does nothing when no file is chosen', () => {
    picker().dispatchEvent(new Event('change'));

    http.expectNone('/api/simulations/import');
    expect(button().disabled).toBeFalse();
  });
});
