Rails.application.routes.draw do
  get "health/up"
  get "/up", to: "health#up"
end
