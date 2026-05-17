import ImageKit from '@imagekit/nodejs';

const client = new ImageKit({
  privateKey: process.env.IMAGE_KIT_PRIVATE_KEY
});

async function uploadToImageKit(buffer){
    try {
        const response = await client.files.upload({
          file: buffer.toString("base64"),
          fileName: "image",
        });
        
        return response;
        
    } catch (error) {
        console.log(error)
    }
}

export default uploadToImageKit