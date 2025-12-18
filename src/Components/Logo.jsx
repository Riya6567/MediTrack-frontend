import { CiMedicalCross } from "react-icons/ci";
function Logo() {
  return (
    <div>
        <div className="flex items-center gap-1 mb-8">
            <span ><CiMedicalCross  className="text-emerald-500 text-3xl " /></span>
            <span className="text-3xl font-sans font-bold text-emerald-600">MediTrack</span>
        </div>
    </div>
  )
}
export default Logo