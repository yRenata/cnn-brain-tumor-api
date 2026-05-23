export default function BrainTumorInterface() {
  async function handleSubmit(event) {
    event.preventDefault()

    const fileInput = document.getElementById("image")
    const resultBox = document.getElementById("result")

    if (!fileInput.files.length) {
      resultBox.innerHTML = "Selecione uma imagem primeiro."
      return
    }

    const formData = new FormData()
    formData.append("image", fileInput.files[0])

    resultBox.innerHTML = "Analisando imagem... 🧠"

    try {
      const response = await fetch("http://localhost:3000/infer", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!data.ok) {
        resultBox.innerHTML = `Erro: ${data.error}`
        return
      }

      const confidence = (data.confidence * 100).toFixed(2)

      let tumorName = data.predictedClass

      if (tumorName === "glioma") {
        tumorName = "Glioma"
      } else if (tumorName === "meningioma") {
        tumorName = "Meningioma"
      } else if (tumorName === "pituitary") {
        tumorName = "Tumor Pituitário"
      } else if (tumorName === "notumor") {
        tumorName = "Sem Tumor"
      }

      let topPredictionsHTML = ""

      data.topPredictions.forEach((prediction) => {
        topPredictionsHTML += `
          <div style="margin-top:8px; padding:8px; background:#1e293b; border-radius:10px;">
            <strong>${prediction.class}</strong><br/>
            Confiança: ${(prediction.confidence * 100).toFixed(2)}%
          </div>
        `
      })

      resultBox.innerHTML = `
        <div style="font-size:22px; font-weight:bold; margin-bottom:10px;">
          Resultado: ${tumorName}
        </div>

        <div style="margin-bottom:12px;">
          Confiança do modelo: ${confidence}%
        </div>

        <div>
          <strong>Top predições:</strong>
          ${topPredictionsHTML}
        </div>
      `

    } catch (error) {
      resultBox.innerHTML = `Erro ao conectar com API: ${error.message}`
    }
  }

  function previewImage(event) {
    const preview = document.getElementById("preview")

    const file = event.target.files[0]

    if (!file) return

    preview.src = URL.createObjectURL(file)
    preview.style.display = "block"
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-slate-900 rounded-3xl shadow-2xl p-8 border border-slate-700">

        <h1 className="text-4xl font-bold text-center mb-3">
          🧠 Detecção de Tumor Cerebral
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Envie uma imagem MRI para análise da CNN.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block mb-2 font-semibold">
              Selecionar imagem
            </label>

            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={previewImage}
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-600"
            />
          </div>

          <div className="flex justify-center">
            <img
              id="preview"
              alt="Preview"
              style={{
                display: "none",
                maxHeight: "300px",
                borderRadius: "20px",
                border: "2px solid #3d6eb35b"
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 transition-all p-4 rounded-2xl font-bold text-lg"
          >
            Analisar MRI
          </button>
        </form>

        <div
          id="result"
          className="mt-8 bg-slate-800 rounded-2xl p-6 min-h-[120px] border border-slate-700"
        >
          Resultado da análise aparecerá aqui.
        </div>
      </div>
    </div>
  )
}
