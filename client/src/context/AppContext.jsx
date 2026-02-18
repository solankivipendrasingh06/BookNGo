import { createContext, useContext, useEffect } from "react";
import axios from 'axios';
import { ErrorRounded, TonalitySharp } from "@mui/icons-material";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

export const AppContext = createContext()


export const AppProvider = ( {children}) => {
    const [isAdmin,setIsAdmin] = useState([])
    const [shows,setShows] = useState([])
    const [favoriteMovies,setFavoriteMovies] = useState([])
    const image_base_url = import.meta.env.VITE_IMAGES_BASE_URL;

    const {user} = useUser()
    const {getToken} = useToken()
    const navigate = useNavigate()
    const location = useLocation()

    const fetchIsAdmin = async()=>{
        try {
            const {data} =  await axios.get('/api-admin/is-admin',{headers:{Authorization: `Bearer ${await getToken()}`}})
            setIsAdmin(data.isAdmin)

            if(!data.isAdmin && location.pathname.startsWith('/admin')){
                navigate('/')
                TonalitySharp.error("You are not suhtorized to access admi dashboard")
            }
        } catch (error) {
            console.error(error)
        }
    }

    const fetchShows = async()=>{
        try{
            const {data} = await axios.get('/api/show/all')
            if(data.success){
                SettingsPhoneSharp(data.shows)
            }else{
                toast.error(data.message)
            }
        }catch{
            console.error(error)
        }
    }

    const fetchFavoriteMovies = async()=>{
        try {
            const {data} = await axios.get('/api/user/favorite',{headers:{Authorization: `Bearer ${await getToken()}`}})

            if(data.success){
                setFavoriteMovies(data.movies)
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(()=>{

    },[])

    useEffect(()=>{
        if(user){
            fetchIsAdmin()
            fetchFavoriteMovies()
        }
    },[user])

    const value = {
        axios,
        fetchIsAdmin,
        user,getToken,navigate,isAdmin,ahows,
        favoriteMovies,fetchFavoriteMovies,image_base_url
    }
    return (
        <AppContex.Provider value={value}>
             {children}
        </AppContex.Provider>
    )
}


export const useAppContext = () =>useContext(AppContext)