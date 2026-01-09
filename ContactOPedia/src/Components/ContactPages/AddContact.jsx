import { useState, useEffect } from "react";

function AddContact(props) {
  // using  onSubmit

  //   function handleAddContactForm(e) {
  //     e.preventDefault();
  //     const formData = new FormData(e.target);

  //     const contactData = {
  //       name: formData.get("name"),
  //       email: formData.get("email"),
  //       phone: formData.get("phone"),
  //       newsletter: formData.get("newsletter") === "on",
  //       contactMethod: formData.get("contactMethod"),
  //       interests: formData.getAll("interests"),
  //     };

  //     console.log(contactData);
  //   }

  // using action method

  const [message, setMessage] = useState({
    errorMessage: "",
    successMessage: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (props.isUpdating && props.selectedContact) {
      setFormData({
        name: props.selectedContact.name,
        email: props.selectedContact.email,
        phone: props.selectedContact.phone,
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
      });
    }
  }, [props.isUpdating, props.selectedContact]);

  function handleFormInputChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleAddContactForm(formData) {
    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      //   newsletter: formData.get("newsletter") === "on",
      //   contactMethod: formData.get("contactMethod"),
      //   interests: formData.getAll("interests"),
    };

    try {
      console.log(contactData);
      let response = null;
      if (props.isUpdating && props.selectedContact) {
        response = props.handleEditUpdateContact({
          id: props.selectedContact.id,
          isFavorite: props.selectedContact.isFavorite,
          ...contactData,
        });
      } else {
        response = props.handleToAddContact(contactData);
      }

      if (response.status == "success") {
        setMessage({ errorMessage: undefined, successMessage: response.msg });
        if (!props.isUpdating) {
          setFormData({
            name: "",
            email: "",
            phone: "",
          });
        }
      } else {
        setMessage({
          errorMessage: response.msg,
          successMessage: undefined,
        });
      }
    } catch (error) {
      console.error("Error adding contact", error);
      setMessage({
        errorMessage: "Error Occured",
        successMessage: undefined,
      });
    }
  }

  return (
    <div className="border col-12 text-white p-2">
      <form action={handleAddContactForm}>
        <div className="row p-2">
          <div className="col-12 text-white-50 text-center h5">
            {props.isUpdating ? "Update Contact" : "Add a new Contact"}
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              name="name"
              value={formData.name}
              onChange={handleFormInputChange}
              placeholder="Name..."
              className="form-control form-control-sm"
            ></input>
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              name="email"
              value={formData.email}
              onChange={handleFormInputChange}
              placeholder="Email..."
              className="form-control form-control-sm"
            ></input>
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              name="phone"
              value={formData.phone}
              onChange={handleFormInputChange}
              placeholder="Phone..."
              className="form-control form-control-sm"
            ></input>
          </div>
          {/* <div className="col-12 p-1">
            <label>
              <input type="checkbox" name="newsletter"></input> Subscribe to
              news letter
            </label>
          </div>
         <div className="col-12 p-1">
            Contact Method:
            <div>
              <label>
                <input
                  type="radio"
                  name="contactMethod"
                  value="email"
                  defaultChecked
                ></input>
                Email
              </label>
              <label>
                <input type="radio" name="contactMethod" value="phone"></input>
                Phone
              </label>
              <label>
                <input type="radio" name="contactMethod" value="none"></input>
                None
              </label>
            </div>
          </div>
          <div className="col-12 p-1">
            Interests (Select any):
            <div>
              <label>
                <input type="checkbox" name="interests" value="sports"></input>
                Sports
              </label>
              <label>
                <input type="checkbox" name="interests" value="music"></input>
                Music
              </label>
              <label>
                <input type="checkbox" name="interests" value="movie"></input>
                Movies
              </label>
              <label>
                <input type="checkbox" name="interests" value="travels"></input>
                Travels
              </label>
            </div>
          </div> */}
          {message.successMessage && (
            <div className="col-12 text-center text-success">
              {message.successMessage}
            </div>
          )}
          {message.errorMessage && (
            <div className="col-12 text-center text-danger">
              {message.errorMessage}
            </div>
          )}
          <div className={`${props.isUpdating ? "col-6" : "col-12"}`}>
            <button className="btn btn-primary btn-sm form-control">
              {props.isUpdating ? "Update" : "Create Contact"}
            </button>
          </div>
          {props.isUpdating && (
            <div className="col-6">
              <button
                className="btn btn-danger btn-sm form-control"
                onClick={() => props.cancelUpdateContact()}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddContact;
