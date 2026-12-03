import './style.css';
import { showMenu } from './screens/menu';
import { showMap } from './screens/map';

// Navigarea între ecrane: principal → hartă (→ scor, la T25).
const app = document.querySelector<HTMLDivElement>('#app')!;

function goMenu(): void {
  showMenu(app, goMap);
}

function goMap(): void {
  showMap(app, goMenu);
}

goMenu();
