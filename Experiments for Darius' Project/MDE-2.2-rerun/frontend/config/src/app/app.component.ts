import { Component } from '@angular/core';
import { DtpsManagerClientImpl } from 'dtps/DtpsManagerClientImpl';
import { DtpsComponentObserverManager } from 'DtpsComponentObserverManager';
import { BaseClassObjectMapper, ClientCommandManager, ClientCommandWebsocketCommunication, CommandManager } from '@umlp/commonj2ts';
import { GemLineChartTypesDeSer, GemTimeSeriesChartTypesDeSer } from '@umlp/charts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor() {
    DtpsManagerClientImpl.init();
    const cmdManager = new ClientCommandManager(new ClientCommandWebsocketCommunication(
      `${document.baseURI.replace(/^http/, 'ws').replace(/\/$/, '')}` + '/umlp/api/command'
    ));
    CommandManager.initMe(cmdManager);
    (<any>window).websocket_connected = true;
    DtpsComponentObserverManager.init();
    // the data of the line chart in the schedule editor and of the timeline in time planning
    BaseClassObjectMapper.addDeSers(GemLineChartTypesDeSer.getInstance().getDeSerMap());
    BaseClassObjectMapper.addDeSers(GemTimeSeriesChartTypesDeSer.getInstance().getDeSerMap());
  }
}
