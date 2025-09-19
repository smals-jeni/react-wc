import React from "react";
import {Lang} from '../../reuse/model/language';

interface HeaderProps {
    language: string;
    setLanguage: (lang: Lang) => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
    return (
        <header className="d-flex justify-content-between align-items-center mb-3">
            <h1 className="h5 mb-0">Recommendations</h1>
            <div className="btn-group" role="group">
                <button
                    type="button"
                    className={`btn btn-${language === "FR" ? "primary" : "outline-primary"}`}
                    onClick={() => setLanguage("FR")}
                >
                    FR
                </button>
                <button
                    type="button"
                    className={`btn btn-${language === "NL" ? "primary" : "outline-primary"}`}
                    onClick={() => setLanguage("NL")}
                >
                    NL
                </button>
            </div>
        </header>
    );
};

export default Header;
