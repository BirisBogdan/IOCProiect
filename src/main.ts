import './style.css';
import { showMenu } from './screens/menu';
import { showMap } from './screens/map';
import { showFishPrototype } from './events/peste-prototip';

// Navigarea între ecrane: principal → hartă (→ scor, la T25).
const app = document.querySelector<HTMLDivElement>('#app')!;

function goMenu(): void {
  showMenu(app, goMap, goFish);
}

function goMap(): void {
  showMap(app, goMenu);
}

// TODO(T34): temporar, prototipul activitatilor pestelui (pornit din butonul "Peste").
function goFish(): void {
  showFishPrototype(app, goMenu);
}

goMenu();
