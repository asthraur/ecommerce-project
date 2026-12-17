import { Header } from "../../components/Header";
import './NotFoundPage.css'

export function NotFoundPage({cart}){
    return(
        <>
            <Header cart={cart}/>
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