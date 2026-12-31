import {Link} from 'react-router-dom';
import {paths} from '../app/paths.js';
import Navbar from '../components/Common/Navbar.jsx';
import Icon from '../components/UI/Icon.jsx';

export default function AppLayout({children, count}) {
    return (
        <div className="page-container px-[18px] sm:px-[4%]">
            <Navbar count={count}/>
            <main>{children}</main>
            <footer className="flex h-[76px] items-center justify-between border-t border-line text-[10px] text-footer">
                <Link
                    className="flex items-center gap-2 font-display text-base font-extrabold tracking-[-1px] text-ink no-underline"
                    to={paths.current}
                >
          <span className="grid h-[29px] w-[29px] place-items-center rounded-lg bg-logo text-leaf-900">
            <Icon name="basket" size={20}/>
          </span>
                    <span>
            goodbasket<span className="text-coral">.</span>
          </span>
                </Link>
                <span className="hidden sm:inline">
          Better baskets, brighter days. <span className="text-coral">♥</span>
        </span>
                <span>Made for Ireland 🇮🇪</span>
            </footer>
        </div>
    );
}
