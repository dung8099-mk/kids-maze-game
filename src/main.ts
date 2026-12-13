import './styles.css';
import { App } from './ui/app';

new App(document.getElementById('app')!);

// 길게 눌러 확대/메뉴가 뜨는 것 막기 (아이들이 화면을 오래 누르기 때문)
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());
