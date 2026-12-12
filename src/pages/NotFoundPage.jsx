import { Header } from "../components/Header";
import './NotFoundPage.css'

export function NotFoundPage(){
    return(
        <>
            <Header />
            <div
                className="not-found-page"
            >
                <p
                    className="page-not-found-message"
                >Page Not Found.</p>
            </div>
        </>
    );
}