class Schedule < ApplicationRecord
  validates :title, presence: true, length: {maximum: 20}
  validates :start_date, presence: true
  validates :end_date, presence: true
  validates :note, length: {maximum: 500}, allow_blank:  true
  validate :end_date_after_start_date

  def end_date_after_start_date
    return if end_date.blank? || start_date.blank?
    errors.add(:end_date, "は開始日以降の日付で選択してください。") if end_date < start_date
  end
end
