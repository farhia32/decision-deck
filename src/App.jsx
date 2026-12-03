import MainLayout from './layouts/MainLayout'

function App() {
return (
  <MainLayout>
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="mb-3 text-4xl font-bold text-slate-900">Welcome to DecisionDeck </h1>
          <p className="text-slate-600"> Stop debating. Start deciding.</p>
        </div>
      </div>
    </MainLayout>
  )
}

export default App