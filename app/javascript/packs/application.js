// This file is automatically compiled by Webpack, along with any other files
// present in this directory. You're encouraged to place your actual application logic in
// a relevant structure within app/javascript and only use these pack files to reference
// that code so it'll be compiled.
import "bootstrap"
import "bootstrap/dist/css/bootstrap.min.css"
import "../stylesheets/application.scss"

import $ from "jquery";
window.$ = $;
window.jQuery = $;
import 'bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js';
import 'bootstrap-datepicker/dist/css/bootstrap-datepicker.min.css';

import Rails from "@rails/ujs"
import Turbolinks from "turbolinks"
import * as ActiveStorage from "@rails/activestorage"
import "channels"

Rails.start()
Turbolinks.start()
ActiveStorage.start()

document.addEventListener('turbolinks:load', function() {
  const modal = document.getElementById('delete-modal');
  const modalMessage = document.getElementById('modal-message');
  const confirmBtn = document.getElementById('confirm-delete');
  const cancelBtn = document.getElementById('cancel-delete');

  if (modal && modalMessage && confirmBtn && cancelBtn) {
    let deleteUrl = null;

    document.querySelectorAll('.delete-link').forEach(link => {
      link.addEventListener('click', function(event) {
        event.preventDefault();
        const title = this.dataset.scheduleTitle;
        deleteUrl = this.dataset.schedulePath;
        modalMessage.textContent = `「${title}」を削除してよろしいですか？\nこの操作は取り消せません。`;
        modal.style.display = 'flex';
      });
    });

    cancelBtn.addEventListener('click', function() {
      modal.style.display = 'none';
      deleteUrl = null;
    });

    confirmBtn.addEventListener('click', function() {
      if (!deleteUrl) return;

      const deleteForm = document.getElementById('delete-form');
      if (!deleteForm) return;

      
      const meta = document.querySelector('meta[name="csrf-token"]');
      const token = meta ? meta.content : null;
      let tokenInput = deleteForm.querySelector('input[name="authenticity_token"]');
      if (!tokenInput) {
        tokenInput = document.createElement('input');
        tokenInput.type = 'hidden';
        tokenInput.name = 'authenticity_token';
        deleteForm.appendChild(tokenInput);
      }
      if (token) tokenInput.value = token;

      
      let methodInput = deleteForm.querySelector('input[name="_method"]');
      if (!methodInput) {
        methodInput = document.createElement('input');
        methodInput.type = 'hidden';
        methodInput.name = '_method';
        deleteForm.appendChild(methodInput);
      }
      methodInput.value = 'delete';

      
      deleteForm.action = deleteUrl;
      modal.style.display = 'none';
      deleteForm.submit();
    });
  }

  if (document.querySelector('.datepicker')) {
    $('.datepicker').datepicker({
      format: 'yyyy-mm-dd',
      autoclose: true,
      todayHighlight: true
    });
  }
});