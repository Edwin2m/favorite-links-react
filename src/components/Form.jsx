import { useState } from 'react'

const Form = (props) => {
  const [favLink, setFavLink] = useState({
    name: '',
    URL: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFavLink({
      ...favLink,
      [name]: value,
    })
  }

  const onFormSubmit = (event) => {
    event.preventDefault()

    props.handleSubmit(favLink)

    setFavLink({
      name: '',
      URL: '',
    })
  }

  return (
    <form onSubmit={onFormSubmit}>
      <label htmlFor="name">Name</label>
      <input
        type="text"
        name="name"
        id="name"
        value={favLink.name}
        onChange={handleChange}
      />

      <label htmlFor="URL">URL</label>
      <input
        type="text"
        name="URL"
        id="URL"
        value={favLink.URL}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  )
}

export default Form