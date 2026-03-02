import React, {useState} from "react";
import {imageDb} from "../firebase/ConfigFireBase";
import {getDownloadURL, ref, uploadBytes} from "firebase/storage";
import ImageUpload from "../model/imageUpload";

function uploadImage(props:any) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [image, setImage]= useState<string>('');

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [dataResponse, setDataResponse] = useState<string>('');

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [loading, setLoading] = useState(false);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [imageListData, setImageListData] = useState<ImageUpload[]>([]);



    const onImageUploadChange = async (event : React.ChangeEvent<HTMLInputElement>) =>  {
        setLoading(true);
        const uploadedUrls: ImageUpload[] = [];
        const files = event.target.files;
        if (files) {
            for (const image of Array.from(files)) {
                const imageRef = ref(imageDb, `images/${image.name}`);
                try {
                    await uploadBytes(imageRef, image); // Upload file
                    const downloadUrl = await getDownloadURL(imageRef); // Lấy URL
                    uploadedUrls.push({imageFile: downloadUrl});
                    await handleORCImage(downloadUrl);
                    console.log('File uploaded successfully. URL:', downloadUrl);
                } catch (error) {
                    console.error('Error uploading file:', error);
                }
            }
            setImageListData(uploadedUrls);
            setLoading(false);
        }
    }

    const handleORCImage = async (urlImage : string) => {
        try {
            const url: string = `http://localhost:8080/nihongo/createSentence`;
            const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-type': 'application/json'
                        // 'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        imageUrl : urlImage
                    })
                }
            );
            // Đọc dữ liệu từ body một lần
            const data = await response.json(); // Chờ dữ liệu JSON

            // Kiểm tra nếu response ok và xử lý dữ liệu
            if (response.ok) {
                console.log(data); // In dữ liệu thành công ra console
                setDataResponse(data.result);
            } else {
                console.log(data); // In lỗi ra console
            }
        } catch (e) {
            console.log(e);
        }
    }


    return (
        <div className={'container'}>
            <label htmlFor="{'imageUpload'}">Upload Ảnh</label>
            <input multiple id={'imageUpload'} type="file" onChange={onImageUploadChange}/>

            <div hidden={imageListData.length !== 1}>
                {imageListData.length > 0 ? (
                    <img src={imageListData[0].imageFile} alt="thang" />
                ) : (
                    <p>No images available.</p>
                )}
            </div>
            <input style={{width : '500px', height:'500px'}} type="textArea" defaultValue={dataResponse } />
        </div>


    )
}
export default uploadImage