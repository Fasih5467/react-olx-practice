import { initializeApp } from "firebase/app";
import { getFirestore, getDocs, getDoc , collection, addDoc, doc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getAuth, signOut , createUserWithEmailAndPassword, signInWithEmailAndPassword , onAuthStateChanged,  sendPasswordResetEmail } from "firebase/auth";


const firebaseConfig = {
    apiKey: "AIzaSyD2NZXZlNPWX2FwWnRwd6Gkephu0cLL9PM",
    authDomain: "fasih-211.firebaseapp.com",
    databaseURL: "https://fasih-211-default-rtdb.firebaseio.com",
    projectId: "fasih-211",
    storageBucket: "fasih-211.appspot.com",
    messagingSenderId: "17054431637",
    appId: "1:17054431637:web:b98597f9d47ba170a0de9c",
    measurementId: "G-94T94BNJ5H"
};



const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);





const signUp = async (userInfo) => {
    const { email, password } = userInfo
    const createUser = await createUserWithEmailAndPassword(auth, email, password)
}

const signIn = async (userInfo) => {
    const { email, password } = userInfo
    const signUser = await signInWithEmailAndPassword(auth, email, password)

}

const forgot = async (email)=> {
    const useremail = email;

    console.warn(useremail);
    await sendPasswordResetEmail(auth, useremail)
    .then(() => {
        // Password reset email sent!
        // ..
        console.log('reset')
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage)
        console.log('Error')
        // ..
      });
}



const add_Item = async (userInfo) => {



    const { title, amount, description, imagefile } = userInfo

   

    let imageFile = imagefile[0];

    let imageUrl = [];

   for(let x = 0 ;x < imageFile.length ; x++){

   

      let image_name = imageFile[x].name;


    const storageRef = ref(storage, image_name);
    
 

    await uploadBytes(storageRef, imageFile[x])

    const url = await getDownloadURL(storageRef)

    imageUrl.push(url);

   }
   

    const uid = auth.currentUser.uid


    let upost = {
        title: title,
        amount: amount,
        description: description,
        url: imageUrl,
        userid: uid
    }

    await addfirebase(upost);

}

async function addfirebase(upost){
    try {
        const docRef = await addDoc(collection(db, "post"), {
            upost
        });

        alert("data save have successful!")
    } catch (error) {
        alert(" data don't save!")

    }
}

const getData = async () => {

    let products = [];
    let postId = [];
    const querySnapshot = await getDocs(collection(db, "post"));
    querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        // console.log(doc.id, " => ", doc.data().upost);
        products.push(doc.data().upost);
        postId.push(doc.id)


    });

    return { products, postId };
}

const getSingleData = async (adId) => {
    
    const docRef = doc(db, "post", adId);
    const docSnap = await getDoc(docRef);

    let single = docSnap.data().upost;

    return single;
}






export {
    auth,
    signOut,
    signIn,
    forgot, 
    signUp,
    getData,
    add_Item,
    getSingleData,
    onAuthStateChanged
}  