import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiExpress, SiMongodb } from "react-icons/si";
import { FaLayerGroup } from "react-icons/fa";
import { SiAxios } from "react-icons/si";

const Adv = () => {
    return(

    <div className="flex items-center gap-3">
        <FaReact className="text-blue-500 w-6 h-6 hover:text-[#61DAFB] cursor-pointer" title="React" />
        <FaNodeJs className="text-white w-6 h-6 hover:text-[#68A063] cursor-pointer" title="Node.js" />
        <SiExpress className="text-yellow-500 w-6 h-6 hover:text-[#000000] cursor-pointer" title="Express" />
        <SiMongodb className="text-green-500 w-6 h-6 hover:text-[#47A248] cursor-pointer" title="MongoDB" />
        <SiAxios className="text-green-500 w-6 h-6 hover:text-[#47A248] cursor-pointer" title="Axios" />
        <FaLayerGroup className="text-red-500 w-5 h-5 hover:text-[#EF4444] cursor-pointer" title="TanStack Query" />
    </div>

    )
}
export default Adv