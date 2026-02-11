import { useBlobFollow } from '@/hooks/useBlobFollow'
import './Blob.scss'

function Blob() {
    const blobRef = useBlobFollow()

    return <div className="blob" ref={blobRef}></div>
}

export default Blob
