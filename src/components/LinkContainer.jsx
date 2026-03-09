import { useState } from 'react'
import Table from './Table'
import Form from './Form'

const LinkContainer = () => {
  const [favLinks, setFavLinks] = useState([
    {
      name: 'Github',
      URL: 'https://www.github.com/camunitry',
    },
    {
      name: 'Twitter',
      URL: 'https://www.twitter.com/camothefamo',
    },
    {
      name: 'Instagram',
      URL: 'https://www.instagram.com/camothefamo',
    },
  ])

  const handleRemove = (index) => {
    setFavLinks((prevLinks) => prevLinks.filter((link, i) => i !== index))
  }

  const handleSubmit = (favLink) => {
    setFavLinks((prevLinks) => [...prevLinks, favLink])
  }

  return (
    <div className="container">
      <h1>My Favorite Links</h1>
      <p>Add a new url with a name and link to the table.</p>

      <Table linkData={favLinks} removeLink={handleRemove} />

      <br />

      <h3>Add New</h3>
      <Form handleSubmit={handleSubmit} />
    </div>
  )
}

export default LinkContainer