import { useState,useEffect } from "react";
import http from '../http-common'
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';

export default function Fooldal(){

    const [adatok,setAdatok] = useState([])
    const [loading,setLoading] = useState(false)

    const fetchadatok = async () =>{
        try{
            setLoading(true)
            const response = await http.get('/api/books')
            setAdatok(response.data)
            setLoading(false)
        }
        catch(err){
            console.error(err)
        }
        finally{
            setLoading(false)
        }
    }

    useEffect(() =>{
        fetchadatok();
    }, [])

    return(
        <div>
            <h1>Könyvlista</h1>
            {loading && <><Spinner animation="border" role="status"> <span className="visually-hidden">Loading...</span> </Spinner> </>}
            <Card style={{ width: '18rem' }}>
            <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">Card Subtitle</Card.Subtitle>
                <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
                </Card.Text>
                <Card.Link href="#">Card Link</Card.Link>
                <Card.Link href="#">Another Link</Card.Link>
            </Card.Body>
            </Card>
        </div>
    )

} 