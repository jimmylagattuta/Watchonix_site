class HealthController < ApplicationController
  def up
    render json: { ok: true, time: Time.now.utc.iso8601 }
  end
end