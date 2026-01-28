import Dropdown from "../ui/Dropdown";
//images
import Logo from '../../assets/images/logo.svg';


export default function Header({ units, onUnitsChange }) {
    return (
        <div className="">
            <div className="flex justify-between items-center">
                <div>
                    <img src={Logo} alt="Logo" />
                </div>
                <Dropdown units={units} onUnitsChange={onUnitsChange} />
            </div>
            <h1 className="text-5xl font-bold text-center my-7">
                How's the sky looking today?
            </h1>
        </div>
    );
}