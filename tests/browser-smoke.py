"""Smoke local: iniciar python -m http.server 8000 antes de ejecutar."""
from playwright.sync_api import sync_playwright
import os, shutil
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('google-chrome') or shutil.which('chromium'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1440,'height':1000})
    errors=[]
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto('http://127.0.0.1:8000')
    page.wait_for_selector('.continent-card')
    assert page.locator('.continent-card').count()==6
    assert page.locator('#hero-map .map-shape').count()==177
    page.screenshot(path='/tmp/explora-home.png', full_page=True)
    page.get_by_role('button',name='Explorar el atlas').click()
    assert page.locator('.country-row').count()==195
    page.locator('#country-search').fill('Perú')
    assert page.locator('.country-row').count()==1
    page.locator('.country-row').first.click()
    assert page.locator('#detail').inner_text().find('Lima')>=0
    page.get_by_role('button',name='Marcar como estudiada').click()
    assert page.locator('#top-progress').inner_text().startswith('1 de 195')
    page.get_by_role('button',name='Europa',exact=True).click()
    assert page.locator('.country-row').count()==44
    page.locator('#atlas-map [aria-label="España"]').click()
    assert 'Madrid' in page.locator('#detail').inner_text()
    page.screenshot(path='/tmp/explora-atlas.png', full_page=True)
    page.get_by_role('button',name='Tarjetas de estudio').click()
    page.locator('.flashcard').click()
    assert page.locator('.flashcard').get_attribute('class').find('flipped')>=0
    page.get_by_role('button',name='Lo sabía').click()
    page.get_by_role('button',name='Practicar y examinarse').click()
    page.locator('#exam-region').select_option('Oceanía')
    page.locator('#exam-mode').select_option('capital')
    page.get_by_role('button',name='Comenzar examen').click()
    for i in range(10):
        page.locator('.option').first.click()
        page.get_by_role('status').wait_for()
        page.get_by_role('button',name='Ver resultado' if i==9 else 'Siguiente pregunta').click()
    assert page.locator('.result-score').count()==1
    page.get_by_role('button',name='Mi progreso').click()
    assert 'Oceanía' in page.locator('.review-list').first.inner_text()
    page.reload()
    assert page.locator('#top-progress').inner_text()!='0 de 195 estudiados'
    page.get_by_role('button',name='Atlas interactivo').click()
    page.get_by_role('button',name='Antártida',exact=True).click()
    assert 'no tiene Estados soberanos' in page.locator('#screen').inner_text()
    page.get_by_role('button',name='Oceanía',exact=True).click()
    assert page.locator('.country-row').count()==14
    page.get_by_role('button',name='Practicar y examinarse').click()
    page.locator('#exam-mode').select_option('map')
    page.get_by_role('button',name='Comenzar examen').click()
    assert page.locator('#quiz-map svg').count()==1
    assert page.locator('#quiz-map svg [aria-label="País sin etiqueta (posición en el mapa)"]').count()>0
    assert not errors, errors
    mobile = browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1)
    mobile.goto('http://127.0.0.1:8000')
    mobile.wait_for_selector('.continent-card')
    assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
    mobile.screenshot(path='/tmp/explora-mobile.png',full_page=True)
    browser.close()
    print('SMOKE PASS: escritorio, atlas, tarjetas, examen, persistencia, Antártida, Oceanía, mapa mudo y móvil; sin errores JS')
