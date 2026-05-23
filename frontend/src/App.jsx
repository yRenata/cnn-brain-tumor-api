import { useState } from "react"

export default function App() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!image) return
    setLoading(true)
    const formData = new FormData()
    formData.append("image", image)
    try {
      const response = await fetch("http://localhost:3000/infer", {
        method: "POST",
        body: formData,
      })
      const data = await response.json()

      setResult(data)
    } catch (error) {
      console.error(error)

      alert("Erro ao conectar com API.")
    } finally {
      setLoading(false)
    }
  }

  function handleImage(event) {
    const file = event.target.files[0]

    if (!file) return

    setImage(file)

    setPreview(URL.createObjectURL(file))
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#4ab9ec6a",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          background: "#1e293b4f",
          padding: "30px",
          borderRadius: "20px",
          width: "100%",
          maxWidth: "700px",
        }}
      >
        <h1
          style={{
            color:"white",
            fontSize: "35px",
            marginBottom: "10px",
          }}
        >
          🧠 Brain Tumor Detection
        </h1>

        <p
          style={{
            color: "#000000",
            fontStyle:"initial",
            fontWeight:"bolder",
            marginBottom: "30px",
          }}
        >
          Upload de imagem MRI para análise da CNN
        </p>

        <form onSubmit={handleSubmit}>
          <input type="file" accept="image/*" onChange={handleImage} />

          {preview && (
            <img
              src={preview}
              alt="preview"
              style={{
                width: "100%",
                marginTop: "20px",
                borderRadius: "20px",
              }}
            />
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "15px",
              borderRadius: "15px",
              border: "none",
              background: "#2563eb",
              color: "white",
              fontWeight: "bold",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            {loading ? "Analisando..." : "Analisar MRI"}
          </button>
        </form>

        {result && (
          <div
            style={{
              marginTop: "30px",
              background: "#334155",
              padding: "20px",
              borderRadius: "20px",
            }}
          >
            <h2>Resultado</h2>

            <p>
              Classe: <strong>{result.predictedClass}</strong>
            </p>

            <p>
              Confiança:{" "}
              <strong>{(result.confidence * 100).toFixed(2)}%</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
