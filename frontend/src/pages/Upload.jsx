function Upload() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Failed to upload product.");
        return;
      }

      alert(result.message || "Product uploaded successfully.");
      form.reset();
    } catch (error) {
  console.error("Upload failed:", error);
  alert(error.message || "Network error while uploading product.");
}
  };

  return (
    <div>
      <h1>Upload Products</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia
        repellendus odit at saepe incidunt dolor nobis hic aut soluta! Aliquam
        velit neque quisquam nisi rem! Vero fugit recusandae quia magni!
        Officiis eligendi, nam, quasi quis reprehenderit vitae inventore beatae
        ut pariatur possimus neque sed laudantium. Nesciunt ipsum mollitia quam
        vitae neque consectetur tempora maxime, quasi odit reiciendis sapiente
        possimus quae!
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Product Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="form-control"
            placeholder="Enter name"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="quantity" className="form-label">
            Quantity
          </label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            min="0"
            className="form-control"
            placeholder="  E.g 2"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            type="number"
            id="price"
            name="price"
            step="0.01"
            min="0"
            className="form-control"
            placeholder="Enter product price"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Product Description
          </label>
          <textarea
            name="description"
            id="description"
            className="form-control"
            rows={5}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Upload Product
        </button>
      </form>
    </div>
  );
}

export default Upload;