import './styles/main.css';
import { initNav } from './nav.js';
import { initInstallPrompt } from './install-prompt.js';
import { initCartDrawer } from './ui/cart-drawer.js';
import { initWishlist } from './ui/wishlist.js';
import { initWishlistDrawer } from './ui/wishlist-drawer.js';
import { initCardAddToCart } from './ui/add-to-cart.js';
import { initBackToTop } from './ui/back-to-top.js';
import { startRouter } from './router.js';

initNav();
initCartDrawer();
initWishlist();
initWishlistDrawer();
initCardAddToCart();
initInstallPrompt();
initBackToTop();
startRouter();
