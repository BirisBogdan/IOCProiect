import './style.css';
import './core/load-events'; // înregistrează evenimentele din src/events/
import { showMenu } from './screens/menu';
import { showMap } from './screens/map';

// Navigarea între ecrane: principal → hartă ⇄ eveniment (→ scor, la T25).
const app = document.querySelector<HTMLDivElement>('#app')!;

function goMenu(): void {
  showMenu(app, goMap);
}

function goMap(): void {
  showMap(app, goMenu);
}

goMenu();
