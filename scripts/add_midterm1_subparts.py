"""Add structured subparts data to m1.1 and m1.4 in scripts/midterm1_data.json."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT_DIR / "scripts" / "midterm1_data.json"


def m(expr: str) -> str:
    return f'<span class="math">{expr}</span>'


VOUT = m("<i>v</i><sub>out</sub>")
VOUT_U = m("<i>V</i><sub>out</sub>")
VI = m("<i>v</i><sub>I</sub>")
VD = m("<i>V</i><sub>D</sub>")
VA = m("<i>V</i><sub>A</sub>")
VK = m("<i>V</i><sub>K</sub>")
R1 = m("<i>R</i><sub>1</sub>")
D1 = m("<i>D</i><sub>1</sub>")
D2 = m("<i>D</i><sub>2</sub>")
IIN = m("<i>I</i><sub>in</sub>")


Q1_SPECS = [
    (
        "a",
        "並聯正截波",
        f"二極體朝下並聯於輸出端，串聯上正下負 +2 V 電池。先算出截止時陰極電位 {VK} = +2 V，再比對 {m('<i>v</i><sub>I</sub> ≥ <i>V</i><sub>K</sub> + 0.7 V')}。",
        f"並聯正偏壓截波（Shunt Positive Clipper）：二極體位於輸出並聯支路且陰極接 +2 V 電池，僅在正半週超過門檻時導通將輸出上緣截平，其餘區間電阻 {m('<i>R</i>')} 無電流故輸出跟隨輸入。",
        [
            (
                "步驟 1：求導通門檻（先假設二極體截止）",
                f"<p>二極體截止時，電阻 {m('<i>R</i>')} 電流為 0，故陽極 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>I</sub>')}，陰極接上正下負電池故 {m('<i>V</i><sub>K</sub> = +2 V')}。導通條件：</p>"
                "<div class=\"math-block\"><i>V</i><sub>A</sub> − <i>V</i><sub>K</sub> ≥ 0.7 V ⇒ <i>v</i><sub>I</sub> − 2 ≥ 0.7 ⇒ <b><i>v</i><sub>I</sub> ≥ +2.7 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≥ +2.7 V')}</b>（ON）：二極體導通，輸出被鉗位於 {m('<i>v</i><sub>out</sub> = +2 + 0.7 = +2.7 V')}。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &lt; +2.7 V')}</b>（OFF）：{m('<i>R</i>')} 無壓降，輸出直接跟隨輸入 {m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub>')}（負半週最低到 −5 V）。</li></ul>",
            ),
        ],
        [f"截波準位是「電池電位 + {VD} = +2.7 V」，不是 +2.0 V，也不要誤把電池看成減壓。"],
        "v_out = min(v_I, +2.7 V)｜範圍 [−5 V, +2.7 V]",
    ),
    (
        "b",
        "並聯正偏壓截波",
        f"二極體朝下並聯，但下方電池改為「上負下正 (−2 V)」！截止時陰極電位為 {m('<i>V</i><sub>K</sub> = −2 V')}。",
        "負偏壓並聯上限截波：二極體朝下但陰極接 −2 V 負偏壓，只要輸入高於 −1.3 V（包含整個正半週與部分負半週）就會導通並將輸出鎖死在 −1.3 V。",
        [
            (
                "步驟 1：求導通門檻（注意電池上負下正 −2 V）",
                f"<p>二極體截止時，陽極 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>I</sub>')}，陰極接上負下正電池故 {m('<i>V</i><sub>K</sub> = −2 V')}：</p>"
                "<div class=\"math-block\"><i>v</i><sub>I</sub> − (−2) ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≥ −1.3 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≥ −1.3 V')}</b>（ON）：輸出鉗位於 {m('<i>v</i><sub>out</sub> = −2 + 0.7 = −1.3 V')}（整個正半週都被切平在負電位）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &lt; −1.3 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub>')}（最低至 −5 V）。</li></ul>",
            ),
        ],
        ["本小題整個輸出波形完全在 0 V 以下（最高只到 −1.3 V），畫圖時注意切平線在橫軸下方！"],
        "v_out = min(v_I, −1.3 V)｜範圍 [−5 V, −1.3 V]",
    ),
    (
        "c",
        "並聯負截波",
        f"二極體改為「朝上」並聯，下方電池上正下負 (+2 V)。此時陽極 {m('<i>V</i><sub>A</sub> = +2 V')}、陰極 {m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub>')}。",
        "並聯負偏壓截波（Shunt Negative Clipper）：二極體朝上使陽極固定於 +2 V，輸入低於 +1.3 V 時二極體導通撐住輸出不掉下去。",
        [
            (
                "步驟 1：求導通門檻（二極體朝上）",
                f"<p>截止時陽極接電池正端 {m('<i>V</i><sub>A</sub> = +2 V')}，陰極接輸出端 {m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub>')}：</p>"
                "<div class=\"math-block\">2 − <i>v</i><sub>I</sub> ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≤ +1.3 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≤ +1.3 V')}</b>（ON）：輸出下限鉗位於 {m('<i>v</i><sub>out</sub> = 2 − 0.7 = +1.3 V')}。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &gt; +1.3 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub>')}（最高至 +5 V）。</li></ul>",
            ),
        ],
        ["本題整個輸出波形皆大於等於 +1.3 V（全在正電位區），下緣被截平在 +1.3 V。"],
        "v_out = max(v_I, +1.3 V)｜範圍 [+1.3 V, +5 V]",
    ),
    (
        "d",
        "並聯負偏壓截波",
        f"二極體朝上、下方電池上負下正 (−2 V)。截止時 {m('<i>V</i><sub>A</sub> = −2 V')}，故要等 {VI} 降到 −2.7 V 以下才導通。",
        "負偏壓並聯下限截波：電池將陽極拉到 −2 V，只有負半週極端低於 −2.7 V 時才會導通鉗位，其餘時間皆跟隨輸入。",
        [
            (
                "步驟 1：求導通門檻",
                f"<p>截止時 {m('<i>V</i><sub>A</sub> = −2 V')}、{m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub>')}：</p>"
                "<div class=\"math-block\">−2 − <i>v</i><sub>I</sub> ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≤ −2.7 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≤ −2.7 V')}</b>（ON）：輸出下限鉗位於 {m('<i>v</i><sub>out</sub> = −2 − 0.7 = −2.7 V')}。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &gt; −2.7 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub>')}（最高至 +5 V）。</li></ul>",
            ),
        ],
        ["與 (c) 對比：電池反接後截波線從 +1.3 V 下移 4 V 至 −2.7 V。"],
        "v_out = max(v_I, −2.7 V)｜範圍 [−2.7 V, +5 V]",
    ),
    (
        "e",
        "串聯負波通過",
        f"二極體串在上方導線「朝左」，右支路 {m('<i>R</i>')} 底下接上正下負 +2 V 電池。截止時右支路無電流，{VOUT_U} 直接等於 +2 V！",
        f"串聯二極體＋右偏壓支路：當二極體截止時，負載電阻 {m('<i>R</i>')} 沒有電流通過，因此 {VOUT_U} 並非 0 V，而是直接等於右支路電池電壓 +2 V。",
        [
            (
                f"步驟 1：求導通門檻（截止時 {VOUT_U} = +2 V）",
                f"<p>二極體朝左，截止時陰極在左 {m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub>')}、陽極在右 {m('<i>V</i><sub>A</sub> = +2 V')}：</p>"
                "<div class=\"math-block\">2 − <i>v</i><sub>I</sub> ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≤ +1.3 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≤ +1.3 V')}</b>（ON）：二極體導通且右往左壓降 0.7 V，故 {m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub> + 0.7 V')}（在 {m('<i>v</i><sub>I</sub> = −5 V')} 時達最低 −4.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &gt; +1.3 V')}</b>（OFF）：右支路電流為 0，{m('<i>v</i><sub>out</sub> = +2 V')}。</li></ul>",
            ),
        ],
        [f"小心連接點：在 {m('<i>v</i><sub>I</sub> = +1.3 V')} 處，導通段 {m('<i>v</i><sub>I</sub> + 0.7 = +2.0 V')} 與截止段 +2.0 V 連續接在一起（無跳躍）。"],
        "v_I ≤ 1.3 V: v_I + 0.7 V；否: +2 V｜範圍 [−4.3 V, +2 V]",
    ),
    (
        "f",
        "串聯負波通+負偏",
        f"與 (e) 同為上方二極體朝左，但右支路電池上負下正 (−2 V)。截止時輸出為 −2 V，導通須 {m('<i>v</i><sub>I</sub> ≤ −2.7 V')}。",
        f"串聯二極體配 −2 V 右支路：二極體必須等左端電壓低於右端 −2 V 再多 0.7 V（即 {m('<i>v</i><sub>I</sub> ≤ −2.7 V')}）才能導通，因此正半週全被維持在 −2 V。",
        [
            (
                f"步驟 1：求導通門檻（截止時 {VOUT_U} = −2 V）",
                f"<p>二極體截止時 {m('<i>V</i><sub>A</sub> = −2 V')}、{m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub>')}：</p>"
                "<div class=\"math-block\">−2 − <i>v</i><sub>I</sub> ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≤ −2.7 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≤ −2.7 V')}</b>（ON）：{m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub> + 0.7 V')}（最低至 −5 + 0.7 = −4.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &gt; −2.7 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = −2 V')}（定值水平線）。</li></ul>",
            ),
        ],
        ["整個輸出波形永遠在 [−4.3 V, −2 V] 之間，不會觸及 0 V。"],
        "v_I ≤ −2.7 V: v_I + 0.7 V；否: −2 V｜範圍 [−4.3 V, −2 V]",
    ),
    (
        "g",
        "串聯正波通+正偏",
        f"上方二極體改為「朝右」，右支路為 +2 V 電池。僅當 {m('<i>v</i><sub>I</sub> ≥ 2 + 0.7 = +2.7 V')} 時才導通輸出 {m('<i>v</i><sub>I</sub> − 0.7 V')}，其餘時間輸出固定為 +2 V。",
        "串聯正半週偏移輸出：二極體朝右使輸入正電壓高於右支路基準 +2 V 超過 0.7 V 才導通，截止期間輸出維持 +2 V。",
        [
            (
                f"步驟 1：求導通門檻（截止時 {VOUT_U} = +2 V）",
                f"<p>二極體朝右，截止時 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>I</sub>')}、{m('<i>V</i><sub>K</sub> = +2 V')}：</p>"
                "<div class=\"math-block\"><i>v</i><sub>I</sub> − 2 ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≥ +2.7 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≥ +2.7 V')}</b>（ON）：{m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub> − 0.7 V')}（峰值 +5 − 0.7 = +4.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &lt; +2.7 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = +2 V')}。</li></ul>",
            ),
        ],
        [f"在 {m('<i>v</i><sub>I</sub> = +2.7 V')} 轉折點處，{m('<i>v</i><sub>I</sub> − 0.7 = +2.0 V')} 與截止平線 +2.0 V 連續銜接。"],
        "v_I ≥ 2.7 V: v_I − 0.7 V；否: +2 V｜範圍 [+2 V, +4.3 V]",
    ),
    (
        "h",
        "串聯正波通+負偏",
        f"上方二極體朝右，右支路為上負下正 (−2 V)。當 {m('<i>v</i><sub>I</sub> ≥ −2 + 0.7 = −1.3 V')} 時導通輸出 {m('<i>v</i><sub>I</sub> − 0.7 V')}，截止時維持 −2 V。",
        "負偏壓基底之串聯正波通過電路：因為陰極側接在 −2 V，輸入只需高於 −1.3 V 即導通並往下平移 0.7 V。",
        [
            (
                f"步驟 1：求導通門檻（截止時 {VOUT_U} = −2 V）",
                f"<p>截止時 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>I</sub>')}、{m('<i>V</i><sub>K</sub> = −2 V')}：</p>"
                "<div class=\"math-block\"><i>v</i><sub>I</sub> − (−2) ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≥ −1.3 V</b></div>",
            ),
            (
                "步驟 2：分段輸出波形與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≥ −1.3 V')}</b>（ON）：{m('<i>v</i><sub>out</sub> = <i>v</i><sub>I</sub> − 0.7 V')}（峰值 +4.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &lt; −1.3 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = −2 V')}。</li></ul>",
            ),
        ],
        [f"小心與 (b) 混淆：(b) 在 {m('<i>v</i><sub>I</sub> ≥ −1.3 V')} 時是「截平」於 −1.3 V；本題 (h) 則是「通過並下移 0.7 V」到 +4.3 V。"],
        "v_I ≥ −1.3 V: v_I − 0.7 V；否: −2 V｜範圍 [−2 V, +4.3 V]",
    ),
    (
        "i",
        "串電池-左極-2V",
        f"看清楚上方 2 V 水平電池的長短板！(i) 是「左長正、右短負」，故電池右端節點電位是 {m('<i>v</i><sub>I</sub> − 2 V')}；且 1 kΩ 接地，截止時 {m('<i>v</i><sub>out</sub> = 0 V')}。",
        f"上方水平電池減壓 + 左向二極體半波整流：電池左長＋右短−相當於將 {VI} 往下平移 2 V；二極體朝左僅在負電位夠深（{m('<i>v</i><sub>I</sub> ≤ +1.3 V')}）時導通。",
        [
            (
                "步驟 1：先判讀水平電池極性與截止條件",
                f"<p>放大檢視水平 2 V 電池：左側為長線（＋）、右側為短粗線（−），因此電池與二極體之間節點電位為 {m('<i>v</i><sub>I</sub> − 2 V')}。</p>"
                f"<p>二極體朝左且截止時，1 kΩ 電阻無電流故 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>out</sub> = 0 V')}、{m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub> − 2 V')}：</p>"
                "<div class=\"math-block\">0 − (<i>v</i><sub>I</sub> − 2) ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≤ +1.3 V</b></div>",
            ),
            (
                "步驟 2：求導通區輸出與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≤ +1.3 V')}</b>（ON）：二極體正端(右)比負端(左)高 0.7 V，故 {m('<i>v</i><sub>out</sub> = (<i>v</i><sub>I</sub> − 2) + 0.7 = <i>v</i><sub>I</sub> − 1.3 V')}（最低可達 −5 − 1.3 = −6.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &gt; +1.3 V')}</b>（OFF）：1 kΩ 無電流，故 {m('<i>v</i><sub>out</sub> = 0 V')}。</li></ul>",
            ),
        ],
        [f"最常見失誤是把水平電池極性看反！(i)(k) 皆為「左長正、右短負」，所以過了電池電位是 {m('<i>v</i><sub>I</sub> − 2 V')}。"],
        "v_I ≤ 1.3 V: v_I − 1.3 V；否: 0 V｜範圍 [−6.3 V, 0 V]",
    ),
    (
        "j",
        "串電池-右極+2V",
        f"(j) 的水平 2 V 電池極性為「左短負、右長正」，故電池右端節點電位為 {m('<i>v</i><sub>I</sub> + 2 V')}！二極體朝左、1 kΩ 接地。",
        f"上方水平電池加壓 + 左向二極體：電池使右側節點升高為 {m('<i>v</i><sub>I</sub> + 2 V')}；二極體朝左須輸入更負（{m('<i>v</i><sub>I</sub> ≤ −2.7 V')}）才能讓 0 V 拉過 ({m('<i>v</i><sub>I</sub> + 2')} + 0.7 V)。",
        [
            (
                "步驟 1：判讀水平電池極性與導通門檻",
                f"<p>水平 2 V 電池左側為短粗線（−）、右側為長線（＋），故二極體左側節點電位為 {m('<i>v</i><sub>I</sub> + 2 V')}。</p>"
                f"<p>二極體朝左且截止時 {m('<i>V</i><sub>A</sub> = 0 V')}、{m('<i>V</i><sub>K</sub> = <i>v</i><sub>I</sub> + 2 V')}：</p>"
                "<div class=\"math-block\">0 − (<i>v</i><sub>I</sub> + 2) ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≤ −2.7 V</b></div>",
            ),
            (
                "步驟 2：求導通區輸出與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≤ −2.7 V')}</b>（ON）：{m('<i>v</i><sub>out</sub> = (<i>v</i><sub>I</sub> + 2) + 0.7 = <i>v</i><sub>I</sub> + 2.7 V')}（在 {m('<i>v</i><sub>I</sub> = −5 V')} 時最低為 −2.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &gt; −2.7 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = 0 V')}。</li></ul>",
            ),
        ],
        ["注意雖然輸出只包含負半週尖端，但導通區間往上平移了 +2.7 V（由 −5 V 變成 −2.3 V）。"],
        "v_I ≤ −2.7 V: v_I + 2.7 V；否: 0 V｜範圍 [−2.3 V, 0 V]",
    ),
    (
        "k",
        "串電池-左極-2V",
        "(k) 水平 2 V 電池為「左長正、右短負」（相當於減 2 V），而二極體改為「朝右」接往 1 kΩ 負載。",
        "上方電池減壓 + 右向半波整流：先經 −2 V 電池又扣掉 0.7 V 二極體壓降，總共扣 2.7 V，故只剩正半週頂端 +2.7 V ~ +5 V 能穿過變成 0 ~ +2.3 V。",
        [
            (
                "步驟 1：判讀水平電池極性與導通門檻",
                f"<p>電池左長（＋）右短（−），故二極體陽極為 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>I</sub> − 2 V')}；截止時陰極經 1 kΩ 接地 {m('<i>V</i><sub>K</sub> = 0 V')}：</p>"
                "<div class=\"math-block\">(<i>v</i><sub>I</sub> − 2) − 0 ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≥ +2.7 V</b></div>",
            ),
            (
                "步驟 2：求導通區輸出與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≥ +2.7 V')}</b>（ON）：{m('<i>v</i><sub>out</sub> = (<i>v</i><sub>I</sub> − 2) − 0.7 = <i>v</i><sub>I</sub> − 2.7 V')}（峰值 5 − 2.7 = +2.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &lt; +2.7 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = 0 V')}。</li></ul>",
            ),
        ],
        ["(k) 與 (j) 對稱互補：一個取正半週超出 2.7 V 的尖端 [0, 2.3 V]，一個取負半週超出 −2.7 V 的尖端 [−2.3, 0 V]。"],
        "v_I ≥ 2.7 V: v_I − 2.7 V；否: 0 V｜範圍 [0 V, +2.3 V]",
    ),
    (
        "l",
        "串電池-右極+2V",
        "(l) 水平 2 V 電池為「左短負、右長正」（相當於加 2 V），二極體「朝右」接 1 kΩ。連負半週部分區間都會導通！",
        f"上方電池加壓 + 右向二極體：電池先幫輸入墊高 +2 V，扣掉二極體 0.7 V 後淨增益為 +1.3 V，因此從 {m('<i>v</i><sub>I</sub> = −1.3 V')} 起便導通並輸出正電壓。",
        [
            (
                "步驟 1：判讀水平電池極性與導通門檻",
                f"<p>電池左短（−）右長（＋），故二極體陽極為 {m('<i>V</i><sub>A</sub> = <i>v</i><sub>I</sub> + 2 V')}；截止時 {m('<i>V</i><sub>K</sub> = 0 V')}：</p>"
                "<div class=\"math-block\">(<i>v</i><sub>I</sub> + 2) − 0 ≥ 0.7 V ⇒ <b><i>v</i><sub>I</sub> ≥ −1.3 V</b></div>",
            ),
            (
                "步驟 2：求導通區輸出與極值範圍",
                f"<ul><li>當 <b>{m('<i>v</i><sub>I</sub> ≥ −1.3 V')}</b>（ON）：{m('<i>v</i><sub>out</sub> = (<i>v</i><sub>I</sub> + 2) − 0.7 = <i>v</i><sub>I</sub> + 1.3 V')}（峰值 5 + 1.3 = +6.3 V）。</li>"
                f"<li>當 <b>{m('<i>v</i><sub>I</sub> &lt; −1.3 V')}</b>（OFF）：{m('<i>v</i><sub>out</sub> = 0 V')}。</li></ul>",
            ),
        ],
        [f"與 (i) 對稱互補：(i) 最負達 −6.3 V，(l) 最正達 +6.3 V；兩者皆因為電池輔助與 {VD} 疊加使導通時間超過半個週期！"],
        "v_I ≥ −1.3 V: v_I + 1.3 V；否: 0 V｜範圍 [0 V, +6.3 V]",
    ),
]

Q4_SPECS = [
    (
        "a",
        "R1 // (D1+D2 同向向下)",
        f"雙二極體同向朝下串接，至少需要 2×0.8 V = 1.6 V 才會一起導通；在此之前全部輸入電流只流過並聯電阻 {R1}。",
        f"並聯電阻搭兩顆同向串聯二極體：當 {m('<i>V</i><sub>out</sub> &lt; 1.6 V')} 時兩二極體皆截止，斜率 {m('d<i>I</i><sub>in</sub>/d<i>V</i><sub>out</sub> = 1/<i>R</i><sub>1</sub>')}；一旦 {VOUT_U} 達到 1.6 V，二極體同時導通把輸出死死釘在 1.6 V。",
        [
            (
                f"步驟 1：兩顆二極體截止區（{m('<i>V</i><sub>out</sub> &lt; 1.6 V')}）",
                f"<p>由於 {m('<i>D</i><sub>1</sub>, <i>D</i><sub>2</sub>')} 同向朝下串聯，總導通門檻為 {m('2<i>V</i><sub>D</sub> = 1.6 V')}。當 {m('<i>V</i><sub>out</sub> &lt; 1.6 V')} 時，電流全走 {R1}：</p>"
                "<div class=\"math-block\"><i>I</i><sub>in</sub> = <span class=\"frac\"><span><i>V</i><sub>out</sub></span><span><i>R</i><sub>1</sub></span></span> ⇒ 斜率 <span class=\"frac\"><span>d<i>I</i><sub>in</sub></span><span>d<i>V</i><sub>out</sub></span></span> = <span class=\"frac\"><span>1</span><span><i>R</i><sub>1</sub></span></span></div>",
            ),
            (
                f"步驟 2：雙二極體導通鉗位區（{m('<i>V</i><sub>out</sub> = 1.6 V')}）",
                f"<p>當輸入電流到達 {m('<i>I</i><sub>in</sub> = 1.6 V / <i>R</i><sub>1</sub>')} 後，超過的電流全數經由 {m('<i>D</i><sub>1</sub>, <i>D</i><sub>2</sub>')} 下地，輸出電壓固定於 {m('<i>V</i><sub>out</sub> = 1.6 V')}（斜率為 ∞ 的鉛垂線）。</p>",
            ),
        ],
        [f"記住橫軸是 {VOUT_U}、縱軸是 {IIN}，因此電阻區斜率寫 {m('1/<i>R</i><sub>1</sub>')}，轉折點寫成 {m('(<i>V</i><sub>out</sub>, <i>I</i><sub>in</sub>) = (1.6 V, 1.6 V/<i>R</i><sub>1</sub>)')}。"],
        "轉折點 (1.6 V, 1.6 V/R_1)｜V_out < 1.6 V 斜率 1/R_1；導通後鉛垂線",
    ),
    (
        "b",
        "(R1+D1下) // D2下",
        f"看清楚兩條並聯支路：左邊支路是 {R1} 串向下 {D1}，右邊支路直接是向下 {D2}！因為 {D2} 沒有串電阻且只要 0.8 V，{R1} 支路永遠搶不到超過 0.8 V 的電壓。",
        f"並聯鉗位短截效應：獨立二極體 {D2} 直接並接輸出，只要 0.8 V 就先導通鉗住節點；當 {m('<i>V</i><sub>out</sub> = 0.8 V')} 時 {D1} 也只能剛剛好分到 0.8 V（{R1} 兩端壓降為 0），沒有任何電流流進 {R1}！",
        [
            (
                f"步驟 1：{m('<i>V</i><sub>out</sub> &lt; 0.8 V')} 皆截止區",
                f"<p>兩顆二極體皆朝下，因此只要 {m('<i>V</i><sub>out</sub> &lt; 0.8 V')}，無論 {D1} 或 {D2} 都無法導通：</p>"
                "<div class=\"math-block\"><i>I</i><sub>in</sub> = 0 ⇒ 沿橫軸水平線（斜率 = 0）</div>",
            ),
            (
                f"步驟 2：{D2} 導通鉗位（{m('<i>V</i><sub>out</sub> = 0.8 V, <i>I</i><sub>in</sub> ≥ 0')}）",
                f"<p>在轉折點 <b>(0.8 V, 0)</b> 時，{D2} 立即導通吸收所有正電流 {m('<i>I</i><sub>in</sub> &gt; 0')}，把節點釘死在 {m('<i>V</i><sub>out</sub> = 0.8 V')}（鉛垂線向上）。由於 {m('<i>V</i><sub>out</sub> = 0.8 V')} 只夠抵銷 {D1} 的 0.8 V，故 {R1} 上壓降為 0 V，無電流分流。</p>",
            ),
        ],
        [f"不要被 {R1} 騙了：因為定壓降模型下兩顆朝下二極體導通門檻都是 0.8 V，{D2} 直接把上方壓死在 0.8 V，使 {R1} 永遠不會流過電流。"],
        "轉折點 (0.8 V, 0)｜V_out < 0.8 V 斜率 0 (I_in = 0)；I_in ≥ 0 鉛垂線 V_out = 0.8 V",
    ),
    (
        "c",
        "(R1+D1上) // D2下",
        f"正方向看 {D2}（朝下，+0.8 V 鉗位），負方向看 {D1}（朝上，−0.8 V 後帶動 {R1} 斜率 {m('1/<i>R</i><sub>1</sub>')}），中間 −0.8 V 到 +0.8 V 是死區！",
        f"三段式分段線性轉移曲線：正電流走並聯二極體 {D2}（+0.8 V 鉛垂）；負電流超過 −0.8 V 後走 {R1}+{D1} 支路（斜率 {m('1/<i>R</i><sub>1</sub>')}）；中間無電流導通（{m('<i>I</i><sub>in</sub> = 0')}）。",
        [
            (
                f"步驟 1：負電壓區 {m('<i>V</i><sub>out</sub> &lt; −0.8 V')}（{D1} 導通）",
                f"<p>只有 {D1}（朝上）逆電流導通，電流由地往上經 {D1} 與 {R1}：</p>"
                "<div class=\"math-block\"><i>V</i><sub>out</sub> = −0.8 V + <i>I</i><sub>in</sub><i>R</i><sub>1</sub> ⇒ <i>I</i><sub>in</sub> = <span class=\"frac\"><span><i>V</i><sub>out</sub> + 0.8 V</span><span><i>R</i><sub>1</sub></span></span> （斜率 = <span class=\"frac\"><span>1</span><span><i>R</i><sub>1</sub></span></span>）</div>",
            ),
            (
                "步驟 2：死區（−0.8 V ≤ <i>V</i><sub>out</sub> ≤ +0.8 V）與正電壓鉗位區",
                f"<ul><li>在 <b>[−0.8 V, +0.8 V]</b> 之間，兩顆二極體皆逆偏／未達門檻，故 {m('<i>I</i><sub>in</sub> = 0')}（斜率 = 0）。</li>"
                f"<li>當 <b>{m('<i>I</i><sub>in</sub> &gt; 0')}</b> 時，{D2}（朝下）立刻導通鉗位於 {m('<i>V</i><sub>out</sub> = +0.8 V')}（鉛垂向上）。</li></ul>",
            ),
        ],
        ["兩個轉折點都在橫軸上：(−0.8 V, 0) 與 (+0.8 V, 0)，切勿把左段斜率延伸過原點。"],
        "雙轉折點 (−0.8 V, 0)、(+0.8 V, 0)｜斜率依序為 1/R_1、0、垂直 ∞",
    ),
    (
        "d",
        "(R1+D1上) // D2上",
        f"與 (b) 完全鏡像相反！兩顆二極體皆「朝上」，因此 {m('<i>I</i><sub>in</sub> ≤ 0')} 由 {D2} 直接鉗位在 −0.8 V（{R1} 無壓降），{m('<i>V</i><sub>out</sub> &gt; −0.8 V')} 則為零電流開路區。",
        f"負向並聯鉗位電路：{D2} 與電流源並聯且朝上，負電流時直接將輸出鉗位於 −0.8 V；{R1} 因與朝上的 {D1} 串聯，頂點被鎖在 −0.8 V 故永遠沒有電流。",
        [
            (
                f"步驟 1：{m('<i>I</i><sub>in</sub> ≤ 0')}（{D2} 朝上鉗位）",
                f"<p>任何負電流（往下抽取）全數從地經 {D2} 流出，使節點電位釘死在 {m('<i>V</i><sub>out</sub> = −0.8 V')}（向下鉛垂線）。此時 {R1} 支路沒有任何壓降空間。</p>",
            ),
            (
                f"步驟 2：{m('<i>V</i><sub>out</sub> &gt; −0.8 V')}（全數截止區）",
                f"<p>當電壓大於 −0.8 V 時，{m('<i>D</i><sub>1</sub>, <i>D</i><sub>2</sub>')} 皆截止，因此 {m('<i>I</i><sub>in</sub> = 0')}（水平線斜率 0，轉折點 <b>(−0.8 V, 0)</b>；注意此理想模型下無法承受 {m('<i>I</i><sub>in</sub> &gt; 0')}）。</p>",
            ),
        ],
        [f"記得寫出轉折點 (−0.8 V, 0)，並標註向下鉛垂線是 {m('<i>V</i><sub>out</sub> = −0.8 V')}、水平段是 {m('<i>I</i><sub>in</sub> = 0')}。"],
        "轉折點 (−0.8 V, 0)｜I_in ≤ 0 鉛垂線 V_out = −0.8 V；V_out > −0.8 V 斜率 0 (I_in = 0)",
    ),
    (
        "e",
        "(R1+D1下) // D2上",
        f"與 (c) 對稱鏡像！負電流走 {D2}（−0.8 V 鉛垂向下），中間 [−0.8 V, +0.8 V] 是 {m('<i>I</i><sub>in</sub> = 0')} 水平死區，超過 +0.8 V 後走 {R1}+{D1} 斜率 {m('1/<i>R</i><sub>1</sub>')}。",
        f"負向鉗位＋正向電阻斜坡：在 (−0.8 V, 0) 到 (+0.8 V, 0) 之間沒有電流能流過，正電位端須突破 +0.8 V 後由 {R1} 承接電流斜率 {m('1/<i>R</i><sub>1</sub>')}。",
        [
            (
                "步驟 1：負電流鉗位與死區",
                f"<ul><li><b>{m('<i>I</i><sub>in</sub> ≤ 0')}</b>：{D2}（朝上）導通，鉛垂向下鉗位於 {m('<i>V</i><sub>out</sub> = −0.8 V')}。</li>"
                f"<li><b>{m('−0.8 V ≤ <i>V</i><sub>out</sub> ≤ +0.8 V')}</b>：兩支路皆不導通，{m('<i>I</i><sub>in</sub> = 0')}（斜率 = 0）。</li></ul>",
            ),
            (
                f"步驟 2：{m('<i>V</i><sub>out</sub> &gt; +0.8 V')} 正斜坡區（{D1} 朝下導通）",
                f"<p>{D1} 導通後，輸入電流經 {R1} 與 {D1} 下地，故：</p>"
                "<div class=\"math-block\"><i>I</i><sub>in</sub> = <span class=\"frac\"><span><i>V</i><sub>out</sub> − 0.8 V</span><span><i>R</i><sub>1</sub></span></span> （從轉折點 <b>(+0.8 V, 0)</b> 延伸，斜率 = <span class=\"frac\"><span>1</span><span><i>R</i><sub>1</sub></span></span>）</div>",
            ),
        ],
        [f"對照組 (c) 與 (e) 剛好是雙轉折點斜線朝左下 vs 朝右上，畫圖時特別檢查 {D1} 與 {D2} 誰負責水平/斜線與鉛垂。"],
        "雙轉折點 (−0.8 V, 0)、(+0.8 V, 0)｜斜率依序為 垂直 ∞、0、1/R_1",
    ),
    (
        "f",
        "D2下並源 + D1上串R1",
        f"超級陷阱題！看清楚圖中的 {VOUT_U} 並不是接在電流源上方，而是接在獨立接地電阻 {R1} 兩端！只要沒有電流流進 {R1}，{VOUT_U} 就直接等於 0 V！",
        f"輸出移至串聯電阻支路（Corner Point 在原點 (0, 0)！）：{D2}（朝下）只保護 {m('<i>I</i><sub>in</sub> &gt; 0')} 的電流源不開路並讓 {D1} 截止，此時 {R1} 無電流故 {m('<i>V</i><sub>out</sub> = 0 V')}；{m('<i>I</i><sub>in</sub> &lt; 0')} 才經 {R1} 與 {D1} 抽流。",
        [
            (
                "步驟 1：確認轉折點在原點 (0, 0) 而非 ±0.8 V",
                f"<p>本題 {m('<i>V</i><sub>out</sub> = <i>I</i><sub>R1</sub>·<i>R</i><sub>1</sub>')}（量在 {R1} 兩端）。當 <b>{m('<i>I</i><sub>in</sub> &gt; 0')}</b> 時，全部電流往右下方朝下的 {D2} 流走，左側節點被拉成 0.8 V，使得朝上的 {D1} 逆偏截止 ⇒ 沒有電流經過 {R1}，故 {m('<i>V</i><sub>out</sub> = 0 V')}（正縱軸鉛垂線）。</p>",
            ),
            (
                f"步驟 2：負電流區 {m('<i>I</i><sub>in</sub> &lt; 0')}（{D1} 朝上導通）",
                f"<p>當 <b>{m('<i>I</i><sub>in</sub> &lt; 0')}</b>（電源往下抽電流），{D2} 截止，電流只能從地往上經過 {R1} 與朝上的 {D1} 流入電流源（此時電流源端電位為 {m('<i>V</i><sub>out</sub> − 0.8 V &lt; −0.8 V')}）。由歐姆定律：</p>"
                "<div class=\"math-block\"><i>I</i><sub>in</sub> = <span class=\"frac\"><span><i>V</i><sub>out</sub></span><span><i>R</i><sub>1</sub></span></span> （<i>V</i><sub>out</sub> &lt; 0，經過原點 <b>(0, 0)</b>，斜率 = <span class=\"frac\"><span>1</span><span><i>R</i><sub>1</sub></span></span>）</div>",
            ),
        ],
        [f"絕對不要把轉折點畫在 (−0.8 V, 0) 或 (+0.8 V, 0)！{D1} 的 0.8 V 壓降只會讓「電流源端」比 {VOUT_U} 低 0.8 V，不會改變 {m('<i>V</i><sub>out</sub> = <i>I</i><sub>in</sub>·<i>R</i><sub>1</sub>')} 的斜線通過原點 (0, 0)。"],
        "轉折點 (0, 0)｜V_out < 0 斜率 1/R_1；I_in > 0 鉛垂線 V_out = 0",
    ),
    (
        "g",
        "D2上並源 + D1上串R1",
        f"兩顆二極體同時朝上！但 {VOUT_U} 在 {D1} 下方的 {R1} 兩端：當 {m('<i>I</i><sub>in</sub> ≤ 0')} 電流直接走 {D2}；當 {m('<i>I</i><sub>in</sub> &gt; 0')} 兩條路都逆偏／被 {D2} 關死，{R1} 根本不可能流到電流。",
        f"純單向半鉛垂線特性：{m('<i>I</i><sub>in</sub> ≤ 0')} 時由與電流源並聯且朝上的 {D2} 全部吸收，左側端點電壓為 −0.8 V，使得同為朝上的 {D1} 跨壓不足（{R1} 無電流），因此 {VOUT_U} 恆為 0 V。",
        [
            (
                f"步驟 1：分析 {m('<i>I</i><sub>in</sub> ≤ 0')}（{D2} 導通）",
                f"<p>電流由地經朝上的 {D2} 流入負向電流源，電流源上端電壓被釘在 −0.8 V。若 {D1}（朝上）也導通，需有電流從地往上經 {R1} 使 {m('<i>V</i><sub>out</sub> &lt; 0')}，但這會讓 {m('<i>V</i><sub>out</sub> − (−0.8 V) &lt; 0.8 V')} 矛盾！因此 {D1} 永遠截止，{R1} 零電流 ⇒ <b>{m('<i>V</i><sub>out</sub> = 0 V')}（僅 {m('<i>I</i><sub>in</sub> ≤ 0')} 的負半鉛垂線）</b>。</p>",
            ),
            (
                f"步驟 2：檢查 {m('<i>I</i><sub>in</sub> &gt; 0')} 的極限",
                f"<p>若 {m('<i>I</i><sub>in</sub> &gt; 0')}，則 {D2} 與 {D1} 同時逆偏開路，沒有任何迴路可通（理想定電流源無有限電壓解），故曲線停在端點 <b>(0, 0)</b>。</p>",
            ),
        ],
        [f"畫圖時只畫下半條縱軸（從原點 (0, 0) 往下延伸），並標註端點 (0, 0) 與「{m('<i>I</i><sub>in</sub> &gt; 0')} 無有限解」。"],
        "端點 (0, 0)｜僅存在 I_in ≤ 0 之鉛垂線 V_out = 0（無有限 I_in > 0 解）",
    ),
    (
        "h",
        "D2上並源 + D1下串R1",
        f"{D2} 朝上並接電源、{D1} 朝下串接 {R1}（且 {VOUT_U} 量在 {R1} 兩端）！{m('<i>I</i><sub>in</sub> ≤ 0')} 時走 {D2} 使 {m('<i>V</i><sub>out</sub> = 0 V')}；{m('<i>I</i><sub>in</sub> &gt; 0')} 時電流經 {D1} 灌入 {R1} 得斜率 {m('1/<i>R</i><sub>1</sub>')}，轉折點同樣在原點 (0, 0)！",
        f"(f) 的完全對稱版：負電流交給朝上的 {D2} 使 {R1} 維持 0 V（負縱軸鉛垂）；正電流被迫經朝下的 {D1} 流過 {R1} 產生正電壓 {m('<i>V</i><sub>out</sub> = <i>I</i><sub>in</sub>·<i>R</i><sub>1</sub>')}（斜率 {m('1/<i>R</i><sub>1</sub>')}，過原點 (0, 0)）。",
        [
            (
                f"步驟 1：{m('<i>I</i><sub>in</sub> ≤ 0')}（{D2} 朝上導通）",
                f"<p>負電流全部走 {D2}，左端為 −0.8 V，右方 {D1} 朝下自然逆偏截止，故 {R1} 電流為 0 ⇒ <b>{m('<i>V</i><sub>out</sub> = 0 V')}</b>（沿負縱軸鉛垂向下）。</p>",
            ),
            (
                f"步驟 2：{m('<i>I</i><sub>in</sub> &gt; 0')}（{D1} 朝下導通流入 {R1}）",
                f"<p>正電流經 {D1}（壓降 0.8 V 留在左側電流源端變成 {m('<i>V</i><sub>out</sub> + 0.8 V')}）全數注入 {R1}，因此輸出端直接滿足歐姆定律：</p>"
                "<div class=\"math-block\"><i>I</i><sub>in</sub> = <span class=\"frac\"><span><i>V</i><sub>out</sub></span><span><i>R</i><sub>1</sub></span></span> （<i>V</i><sub>out</sub> &gt; 0，由原點 <b>(0, 0)</b> 出發，斜率 = <span class=\"frac\"><span>1</span><span><i>R</i><sub>1</sub></span></span>）</div>",
            ),
        ],
        [f"重點再次確認：{D1} 的 0.8 V 壓降只增加「電流源端」電壓，而考卷標出的 {VOUT_U} 只量在接地電阻 {R1} 兩端，因此曲線必定在原點 (0, 0) 轉折！"],
        "轉折點 (0, 0)｜I_in ≤ 0 鉛垂線 V_out = 0；V_out > 0 斜率 1/R_1",
    ),
]


def make_sub(prefix: str, num_label: str, spec: tuple) -> dict:
    key, short_title, hint, concept, steps_raw, pitfalls, ans = spec
    # Guard: ensure no raw '_' outside tags or 'finalAnswer'
    for html_str in [hint, concept] + [h for _, h in steps_raw] + pitfalls:
        stripped = re.sub(r"<[^>]+>", "", html_str)
        assert "_" not in stripped and "^" not in stripped and "$" not in stripped, f"Raw math char in {prefix}({key}): {stripped}"

    return {
        "key": key,
        "label": f"({key})",
        "shortTitle": short_title,
        "diagramImages": [
            {
                "src": f"./assets/electronics-ch6/{prefix}_{key}.webp",
                "caption": f"Fig. {num_label}({key}) {short_title} 電路圖",
            }
        ],
        "solutionImages": [
            {
                "src": f"./assets/electronics-ch6/{prefix}_sol_{key}.webp",
                "caption": f"Fig. {num_label}({key}) 解答圖表",
            }
        ],
        "zhHint": hint,
        "zhGuide": {
            "concept": concept,
            "steps": [{"title": t, "html": h} for t, h in steps_raw],
            "pitfalls": pitfalls,
            "finalAnswer": ans,
        },
    }


def main() -> None:
    items = json.loads(DATA_PATH.read_text("utf-8"))
    for it in items:
        if it["id"] == "m1.1":
            it["subparts"] = [make_sub("m1_q1", "1", s) for s in Q1_SPECS]
        elif it["id"] == "m1.4":
            it["subparts"] = [make_sub("m1_q4", "4", s) for s in Q4_SPECS]

    out = json.dumps(items, ensure_ascii=False, indent=2) + "\n"
    assert "$" not in out
    DATA_PATH.write_text(out, encoding="utf-8")
    print("Updated scripts/midterm1_data.json with Q1 (12) and Q4 (8) subparts cleanly.")


if __name__ == "__main__":
    main()
