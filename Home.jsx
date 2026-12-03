import imgUrl from :./images/img12.jpg";
import { useNavigate } from "react-router-dom"
export default function Home(){
    const navigate = useNavigate();

    function signup(){
        navigate("./signup");
    }
    function signIn(){
        navigate("./signin");
    }
    return (
        <div className="hf bgi " style={{backgroundImage: 'url(${imgUrl'}}>
            <nav className="fxc jsb p2">
                <h3>LOGO</h3>
                <div>
    )
}