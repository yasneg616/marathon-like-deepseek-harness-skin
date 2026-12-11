window.__ModuleLoader__.load({
  id: 'dsh-industrial-acid-skin',
  factory: (require) => {
    const React = require('react');
    const { createPortal, flushSync } = require('react-dom');
    const h = React.createElement;
    const ID = 'dsh-industrial-acid-skin';
    const CSS = "@font-face{font-family:Industrial GRID;src:url(data:font/woff2;base64,d09GMgABAAAAABOcAAwAAAAAJuAAABNIAAIAQgAAAAAAAAAAAAAAAAAAAAAAAAAAG4EgBmAAgV4RCAqzLKMbATYCJAODDAuBSAAEIAWHPQeHcBszHUVGhY0DQMTWAoj/6wROhwNjwf0DYdpXg2x0J61LogxBG2lnkRDt7P2pfoKD48V+2MfBnxxmUpeba9dyzQhJZn/gt9kj3E6cuSqMRQp8wjyBiYSB4LejWRksz+wbK1bhokM/Pqc2I4i186S4YH1RkyVLphK7KeMH2+r2F3BzX6DD4bBHc9saJX6bCyZ6iFjKtESkNQbd7XjBWh4CxMP/H+p972XaxFBCNi04j6+24kVLwWu68RMN73qSEo81woHo9FA830oQTl0I7tqPQ8L/fu7T5u7klJd8gbLgdoWuNe/f5MPN+2+JUpGp6ttiuiVeriLS9RWGKL9Iar8rkEOhKqztdHxdp6oylm76C5II39vOZWzqKzGINb+RzwgYBAS7dsJsdhYoOEToVyEBmLdrVBhdJI+MrINGSRZdRt52sTkHLmaFrenASQnSZnIrbbJm2rzdsTJoFa3RWE9uqcULiCjbQVTCcCQTeJ83fHpUDgWukAHCgdkOJrgMSBAXGjhx0/q8Dz9dFTvPBQBEWPQlnCybmq+1eP/3r6NGvl7qBH1MDT13b59ZRlxNXE/crKWxsADmciQGWJr6Hob6pcRVxHV2EVqYXmg0zfO+JWAA943u0gHjCEQPxO4QcHMtZPxEGLdFVdXUlUWkpJUU+MX4JAQENRW1hFVkJGU1xHXltOV1REREReG4NYIAwBsGACcAoAQs+gIUl9wsNRp7WBRiwTAXBMMG5RuClv0lW5Z4YL/MlwjzaIZHNZFfTOyBo8uUh1EkUZYkeZJsj6p0sH1oUCBJJDmQpMkRDFEfTNM8GQ4ObycHk+KwFEcYHDrig0mSnWq2Nbmn7/ChwrBeArWDkGhPBkPFJWOJImxtfRflMqjaki3hIbaHB+JCHR4k1XgwHhwdtMldM0qkweBAPBjEL4s4i95ncQq4zOCNTbWBEX80qu4MHdt5ie31AjOapqovnWNp0nkdmcyx/DCV46H8Wj+iYOujduhimxrMgqmo0Jkhp5zV0rf176nWFFXgIis4rY+4YR+5Sk5cqFJCReN0Hi5xA9gUbQNhFiCWIA3Fj6IWsfpdRtFU5qyETOZ+l9XFfXklAi+wxoZ7Hw05VfHfslIbuV9GLYqwWbeTE/0kaAGEn0Au/yya/FeK7Vu0QSnz8PdUR+Amc6GmUjpuEGlPmIznti4QeesuBBgG9sVS8oUSy9xT+M0hk8ahM+Yc5wTetHmyhQElEdijDbhw4g/k6ZfMy+tS6jd/P5RVuZHxSm06XZJZmxw91i3c76I7K+tVhb5dY7Lp/RhqOXpPWfWRhpzWX/j39DlVWGKmH8r4ORm4PYRaVREvIME3ee0JXGjlseK1a6kU1Qfmg2O5LooXuIGGbfq70Oip6MDAtTvY5HRWal74ZGV3XBStDdxiC/q1am6wL5ruE6ogRxEu4HZlvsCEPYxb5HTx/YjMBxfb6UODQLKlI4RLzIIWvRU9Zz/VU4lYWQLvyyi6IpRLPFNEBSvSU5wz4I1rRIsKvc3maOK//yBh5XG3KydDHXIpwCRcAGcpKSkaR/BiWRUDxUQGrYIznq1ULRGcgWLeXsKe7BtUVKGJ5aKV6LS/YleCHN4DHwN7TeZdTiOZS2leZI5tOt8VndkVrC9JSjKBMWCWqmXLtWe2e9YeQyyjIKu8kvLluoWX0Wo83/i1QT8zmPS1rLqN4V7Rmx2dw7UGtuE6VVm/rgyWLV0U2stc8+PpqdQb5SlHvqKsYFE9O4MOjLIiuCoCoYwlFu3ZUAfe6iAzdjQfqO7WFHCyEGxXicH9V7qMwGAJ048fSHr75txsXBsDCpGuZZ0d4uw19i0qJmig+fCWvlFd+WOedKLt3YjArqQHcrgi147AGyE48Y13sHCMU7YXbFWeQX4zXVfezdQHIfj0+UPewoxKrQkT5+DYT2lGpnCFPlHUsDYx6S2Pz+oBVVnDKt2Xr4R9/22G5tfOax2uumxDt0y44SUT6IvU2uWAH21dN+lkHi8A9TVm0VEZ0wyLgXqXQ8lfz+nKfcqxZ0xBTcfJBfvvXkb0YEZGk6YKjt2Sn55mr8dCOVpCw2hYSc29yQruUkt5NmGVem3K5y/gLpmZq1/WznaaldDIek03dPAie7YHZ/kES0lTe6ZWYr+fYEZo+Ga3WrSmGovX0YuM67QOv19m7U5QSm0v37eadvZw7QkWLrTdCjnpjr2WknJUWlN+R+dwC+SEwp0gsE059PN8nI+ip8IrzLTUvH9FNBlUvzbhbh5wwNIXK9tlu4PJpuP0WsOD52veTBrLNecvmvZwK3yqUVEpc+5lugpPd6KDJ3BHVhUWff82mZyVi5QlytLJvnpL7wq2jfNkNH1ouH7vyy0UA9WbazC4RmhyKla0p6bb9JRnF7jrqR3e4868WlG/lSzeNXZ2LJfDJDGBMqs1s340mI0qpHMq/vr0ejevH78Npke1PA4WbhEJniAshtmYwHqZ/2j810lBDv4sxmXsi6fR6FdXyLss9l3iJX5u4dA22WV3ab9x59msjr6TDXaWwJg7tu0fF+fVnuJb1V2yah5XNu8EZA6Hs/nYgWiBRBB2QLISRSHv6ozNWkNzfdWv/Qtv1YvGHS9N36X8nwq07HUeXou6bO2MBv3ra6PZLpAvpn3x7fud4Wi1Diizqzir5BfkKhyVWTA5f6dPtV/WBHvlw104xSlN/sjImIXtjJsYfsgvVwHVKebPidMnPxbXl6henstdNrAT9E+d3d5htbACaDOn3rWb9tRxehIutxa1FSXOHA3cXZtZw9mUv+ooUOQptOTbFy6laCY3C70hTyZ2VLUXn3eyXWYvcmq/+4/D9dssM+DJTpuuaxyQfdR34BuOitJ755Zn1Q5AtkzkuAS176AEqhC3BKr+nPd3dl7iIHLae3PYeuJ2sQ1QTr5vjn93KepdVMAqR7e/KCoLQL4gCe/1gJy04HghruyEPEW2nsxH0c8oqnh3bJ23lPqVQss6Ttj+GWv6NnW1AxjHfF2sbosC3UY78B/P7sNK/QAZNejLZZyd+L8A83np5wwsPA+lRzKN+/+kXs1zSeo/aNzf3aruZUd/u2nZOs6Pq/5+6q6Oa07TLOHElbnU79t8n8q73QcciWeTlmyLxg9vOerTLYSnqlPxz07ua9nCFPmvW/VvL+hf3EuqMUw6YN1JnTHNaoCVK0vn+MfjbVq1CJbGDzuZFyzYT8y2xxRKBx5S99T+om/uBJPBsQrD/MgLn1jmMVb8D12HRxbrDiquuyrr6QaaLAllpxEMObG121re3PCrSsyXuVmax0DE0NGhkd4vIvNQK/Er9k58ZOdkyrkb6e398l5IWskWxovZBfocu+r52o/k85SPI5Zc33wqtf7jjq+1UCG/wbP07EnTnXU/3HTYK8qN4MrxcS1xJgRC+mo+nyUyu2Wt3crjWSun87nG+xR5VqYHCAu3yztLpIFNeT2gf/HsQIRbSVowr0HptMjxJm8zTANHm4IzbpUq3us+FNUTBalabYfXkZMTTn2zcXIdnA1qbn7uUQJG8q4RhoQw7UIoOSNTm1jVe3/TWO241YKDO/K20b7xtvt9QL94l8f9T4QwyR1/8Z17jygu6ozNM1OM2rst4IztRMDWNtDWfLBnu8LB5tUag1HsZnbs8Y4ZYFzK5ZrXWpvHCqxrgwulKbc+HSy7ARuXv2Lu/HysXdqlOMvZ9NSGHx+vfzz4Rt/xlHmg/Z8k4j9lb3pXU3UgprmxnL3pVURp/+r5qp6QG/BObYK965tE8qP4kEdo/I3iGIhXY/IGzQxVVW9vu9t+r2Y/QXwwl8c7Zs4Fbc6B8j/l7kxjSC09Hkia92cv0+Xz79SF+6i+fgqeCZEaPvdBX31ObDqVz2IV4eqfuH9NuoheB0Pl2uxnlr8rljR/sw3ayHUMBCpBPLaa2+9A8BL+OLA2/FlsvcEGvlijyH2NDFEHQ6XMR9HVH3b0ukjfiZv6Ghe25F3betTrwDf7JqCrajrK2MyWcAvWiu9osoBnvUOzJXbtj5DgL5uw32GU4gPmz/xSjnrrEvs98LdCEpCFd2FoatI9IfNGJEjAmAJoX+wTYCYJkPiQpPHe8GPxBuQgwkI0mShqyJcUmz3asYnfC4VHsz8B3hm2PYY4IX0lfYhPRJSJOoDtD5i3lrd9UQlAbneTTEiMmo1qVZRrXK9drwRmnICuhUQjkuxdfSVCYbtQqIWi5MD4OhLQHVG0G0Xxbo70aESKbOjLYjJ7hcLxEOQY4v57cBDooz905Tjduh1AnuZwBILrjugQil6/1F4mvOpIDPkjs4jP0ggfhwwj1kkg57q5GUb/Q+rqiQShsBdFNVF0SCicQVkm/f8yMIpPCkyNAZPMS74WZPt5FuKeWwW0xpqiGsyuvIo8ONDs9ThzE8F0H0lPAy3OMI1NTknLAk7rj8Kg6LZAXYQwdFWooDb5pxyQioKigo6TAdKUlMi6WjVDWcJOS25ZhLKaqQuFZsi6CZxzS+1WcCwJ82rCwNvw6kz7sbfC3pFBjNe41F55GGh5oQsjnf2wgnlx8JnJ4DjMyxN1D29MpAwA9QyhD43Zrdz2Cqq/eUp/uLSnnfa9up23T8f0Q+hdMPnU6vdgG69eV1jrpxrqe0DBvh6MvnVTEx+8iVAyDdloiLokAvtbt/g3d9lqNVZbqPe5PZvlEM6NdUrmK102oB7LYVvc28IlnNljHHGHLdh+gGJB5Vb6vjBIgqkv+U48sd2Ino2B2wk+Q5AdZ2r9YDfzhbPk/gm4ok0oNsn0lyaGFwXNZlTudzmS/yYByCsIDn2H+brdhOM2hzoM7a53ADd+uZXP9oQbR1bw3UFzj4e1HvGSuZvOcpGt6/aYz/yAcWcaFMj1nKpTWA7qDepLZ53URP/ahlwLTanyjNE1GxYOBe/gcZXTNzE8/kQPBTw+yqT7J2xSzIYQuR4/pf+UTUjtxatb/MyUmtf+WHGJ8PGsQ4K6Ce9nfKXTeee0h1tN60gW1AXHdyplEqTpcPEMMUf4OaEBuaIWbK8RU1aslDbvp5HmZ9aW73mX4KJgfylG+u9RgiPBUjlh8+bIBH+1cJpz3rI1/OOrEsX33UDjl2Wykd0voSDuoRNtdfvtuGueTHHmUnf31e6hfP4PPYfyDifPskORRn5mNgHHlXu3vLHowSzHqoD4UNNqB0eJ7Ru+U/jxR/dNMfmC7npW8QhZXcQ964pU6OJmXwOFiVMtWeva7bMU2eeU7JHat7BI2NLhvksFkP9nbZt8Rcb5+T5SSPQTfy55hteMFMd8CIp+7gPqPvlD8JvA3OqjErsb5cfB5P+5ir+rfw/IMw5h3cZSEt/fikr1ztnzdqaJ9IH8qV7YE50xCzvf3ccTm9xwzUPXs3+6ZQMjY7Ty6wcGJxg8L9bNI951d1c1+oPCPQcAT5+9/++bcs0Odze/h5VkEwZDttrwI8MMO08Dw6V5Z7NdEQDD7cm1+Xh4IGo+p5eXUHIOrdj0YqDEbqp2HlXJtp1BVdqFQzsv21KWM/OJqIKw8hkrv9pro9yoo4ZeGGdje86222r0bGuT5JIOLSqgFzelg9r2IIMgosT0tvYKSh+1OjEz26WhvV/CoE2l2LZIgkVulRJBNy1FqXBatiYyAyPdwpnKLCQhI1CIRQwyD3cd2jxvneFVA1+tPsz0timH6QlQIyMR2ehpgOZqKLHgXFiKeUkuizypiaeCwnLMzN3yxC6pbdIZUrlICFU4X86MOcGHJqBUklDt5Gk17MrvGfkQFSTeFo0vj4DlDtKgRtoetHoYQ3MPK3bJw6n9OxEfzVOQWXmLKL4ewTXJd1e2NAKHO4pAgPqXHtsNvheQ8PdCZyNyYlR6sToOeluOxqQn/qtXazO/JXAEoT8YvzvQZ3M2g3XZ8uL9eJ1Ne41P5N0I8WdU5blseZblEjzPqDDf6GgDym4SiWwwliE7Lt333Cs1n8yuZfD70x2eI87XOyY8CuH+xwnxBnVOiKYx2K7uHPF5moO1DA/uJtr4+s5X0BGtuz8e1pKzO9SH0lFzTqiWNxTm7bsbhPZmJmbW+pYQjjOwdjQzApAIextzYOiIxiHA0VHvk9ZOsP0UpMXS7can7cjJwcaXAPS2XAVxIQHC9g0thsAj2io2Kkpikuzba8EhaaPYjfQQ8lb7A4tGKojlELIxT0DRhj3mL8KV/WBi0Es0OsiG7gMxcaydeWPPnhrGx4MjLxpB/BZtrCCaaoSYQIhyWCHyi8mmyTBiH0bI2lMIteBoiCJi1HoDOO1AIBbmF5IWzmIoacxGHmBABrMpQ5wFD8s9uTcMcMuE1HRDmZbtDMX943o+CMEIiuEEyeNTAqFILJHKaIbl5AqlSq3R6vQGo8lssdrsDqfL7fH6/PwCgkLCIqJi4hKSUtIysnLyCopKyiqqauoamlraOrp6+gYFjQ0LJC23RgCEI5AQCo3BxsHFc39lLBgAwhFICIV2pzINAOEIJIRCY7BxcPHcX6kFA0A4Agmh0O5UcsEAEI5AQii3K/HcU8kxOwjm/krIoHRvS0TJqdSc0tTR7crY7jXyggCwG1PmTM6sg+EBnjMN9xkeDY8QpLPkqQqyjRXOf1QAAA==) format('woff2');font-weight:900;font-style:normal;font-display:swap}\n@font-face{font-family:Industrial SIGNAL;src:url(data:font/woff2;base64,d09GMgABAAAAABd8AAsAAAAALRgAABctAAIAQgAAAAAAAAAAAAAAAAAAAAAAAAAABmAAgV4RCArCPK16ATYCJAOBSguBSAAEIAWHVQeHcBtIIUVGhY0DQMT22cn+rxO4ITCwPtAyjJRYseAIiIpSY0DbXVthZxvFK/Z1dljxcfhymM4z//53U+c+fGN1j4yQZPbe/cqZZGGSRUB1QK0EUqgOZIEcoD1Z2VdbYYiFAVRA+g9P2/y3UDeMXJTVYBRgHRx3pEQbTFGwMGuRVky/Lr9LoxYuddZKV2HFopKIuu3dvGDQpIEGxAkm/JKmCf69v9V/VdD9pApWCQQyshIS5IrLSKR7OO8yttq7322Ho1g5f2RsmN5xJw5ERQCCG4xZN8qqaUlPVdufF4i9U1iHDPBTJI2kO2v31kHnqE9RcpaZ0IcMTU2IAUnSOccPEX0ZuQyYAabGRsjD2AVgYihPS8y3JalwVParfP9A1Ze5Ts3bzrMAx8eMUQb0CR9WvqGkF9seP3Wzjb3G5XC9bCXfXhUCc6Gn6+GnZwG9EgJIkDA51qvf7WFPOBBORq2KsnqWMyKSYHK5N/ttYXfYH2mA0p+Nrm75+wAQTnx/fW4ev7q2uqmGBVuXsP0qaI5KQiqQCIolgBAfCQ2EgQwWTCAEQoyNiSMIXSguGZ61UCgqTs2DS0GKDUfVPfSYK4C4Ad3rTZtlQP1dHGIto2a1MSeVvt2/0RZvGafzLhXBS/DH7I5ckKicXV37e/ChsgojCZ+F3NaQ22V22eIuodOTy2KjhN3rSXgD3iBZpNemd8uAVzpsaovW5Yg7JTmEQ4YiPqc96fDbdELniCUCEYd0WYWwCzJotUa1VpBHJ4mEFFa7yeTzu4kiUSFzoilrRHrS6Uivl8JKb6trevEyX5zny2ybdS5hi8rmPQi2aTi9zx501uAsF7mN2BxhicKlzZ8eBWU61wc+0dkwO7nwuT3GkqDMTKpG+6KWFYZsLkBwnXTUM34fl6E8zdtk5/6F20wfLGqfY5kNqPIKVjdo82r7u2KVcDqOGOXP2J+d/M3nMX1mqADua3hw/uxk3+btX7nCI5qLheAqVXlbJy1XS0N67fFcALdYQwl950NpSEfGckvFQmcDllSAb/P41SY/YrlfM56oGGmlqUnLWYKDq4nP4yNiaO2W5VzAb4Ltj4r7m+uaq2q6PbJwK8Fqmj7Rkxs6DHOxwN9je78G9r+5LQpd/nd2C5/HZcjO+kQ+yMy1VNnt/xY11qHcxvS0xjXobG+RdeEenraMzb0BLUe1DEPm8zaRZMJAGmpJj1J+LTJHvuoFn6j74zGG0yqvocvK2UF96M966DikikWSCsP5NRxVtW41WwxmBsGPuRULwdVy5IdcYTkXyV+h9rn93u6yIvvKE6KhYfpWD2uRT9PBjzroXEFmCBjKGXzivWB7e/QcMaUiObfIaqXDPV0kL8jgtZNmluvaOcl2qvq14OYEJ9IrHUJJql796gUIVlhxhNzstLtn+VSzNb8DwfcZevGpA/F7bDLT4Bj/peaD12t1ndseuuzDE6g9R253BVd4r0zDCg5owOsX80Lw363NfGkgp0s068htIrNHe+k2c0l9aKtzSU9Nk1qOPXCFWypA3ntmyCWe4xpfsDy1b/lum3SOhnQ+sr4YsXKloyT9ljliMKeVWNOSnjzbkgOtoV7uE2FTeQobavC65aqB3FbcO6qkbQ1XskdU1EaRPGUvki96/XLhdSoum1bpUUluQGPGsq/wXRGEQGqwkZNueUGPqNjV8bKMJflcMC9UnFuxbxlPYiTn7DkwGwe0HweQ/jpQMsvllvQLHUg7s3S9KHpu7/YJDl5b50kLTrfkOrNvDWfYXpEM7TfkvSSLrFilTiQya9IREQSpjZpQ+2y7m9PvfFWhILnb+bttaxBukQupCeT57sM6OQgGuiQgF7Y+2XkDIkcaMNX3INGmqRLKzFSCw1Z3FioMFnrcLlcYNh92QFKoqeJZIT3bSy1LvuqWdNJ9oSEtSStVAu0vnP1a8ISRHLiOhhBiM4MHazaj7R8zUefgCug7ZrnwSvHG5uWwgFxVLJKnAkbSTuqwteh42DspjUKjdW979zP5ku1xnGZZJ1p5KaENdr1l9S+MfdJzMIelE4nOmjgprOXKUYnpvp2d5Pf6biqgx6R4i/+Q/z7a2SVNjpyRyXnBprMG1cgxxlhL083rlmOSuzU7yJcPqiQJPj9WGNQxHpmNWzlo897rHKcZMlQkmlabmjm52ecPd0EGyLJeJWyOHmEI8tZBVBbJCimZfyUXqokvK+aH8Stq5kLCE9JJz84KdmZcihMeFQ66D8HBL6KA8hDzcX71kmkmmhLwgO5d22aziDMHrwS3kE7bhLbnggqwqVdckARhxc6L+nHEi24PncDujzO9uxXyypuciCfA2FwUENiiHxLWd/c0KEX1Q2aTHUhgHLkV8IIeHEDtghj9KbkLorVVjHmUg/Xto4krZDQTtLnCMvOHc2SLJttSsXJOsJ1n+Z+e1Y9gNuQWvu+v57tr19JoGTdaQmvbl3Wy88RBz2Nchg0VP9U8YkPDcmT0bmPxEdDy+LPZODggINy+BE9pzr0BwxDx+mckKBZ3e/BBeOiNBLZHdfH96+gI98JGg6YOWhYB1TP93nICQXJrgDpP3eDZCd93rv5aqeOHPpbfBlXFKjjd4DsNhQmzg6u7Dnz+nJ+249+PmriP7zqQJqjPo/mYZ2ZlfS07anCyXIO80y0x54UXZ1ahOX10LR3tWZ90ZsCGHki42vPztic0gXuvTLa2ybnQgGpLhbtCpokNSdeRBu6dJvlzq+CoWEAPVRw1u65DvM8KyztDdCygc6ZRuClAkoP6q69B04CGdAH1IceXEBWbey89QhtAKO1pcO3xXi7xZP/mIgz4rwc3oH7KzxVeM46mcKKVb9shvH3+Ii/utbfx1gwp2V0DjpXnKpTUuc2phP6swqAizuClA3GBw0axKftzaSZ+fT8GLuG5wvLeCwp0sJG+v6+CmaD9/Yjl74COpj1q8T/buLCw3de7tyGQMwRWjoVEKe7OSdSu3FtIZ1x6TqHNyYYQLmaYUlnUzv60AbBm4o999SJCw9zrujAysAXyLP/vuqtmey5/7WdtllWR54sV7qDsFkSEsIHMGmlRfL4UyiZdm+M+8VbSCb6fE6j+ewE8soHS4jcypo5v4KerIyRXhH0fXWuiNjGir3oNNo5MS67Ye6K0ZxLpsfmdd/3ucSYJOmfxTZkge0xnUiOOH4m1QQvRs+i+zlX7UkHZXRg6jDELFNWwOStRy0slnFKguXvUDLMa01JYBuvc52RK/pwD8JXgztNBEqMZCd7UyIHTfiyIRFxUH7bCCgxcKxTI1I/O4SPq/ZxZbZT2SP1nqQqhD9gyJHsmm/SIr2gShbSyBNalbBIgX4u5GPIDe6P+VYu9csndOLvt/e4xyp41GnW/NLcDyQWRULdaojGfy5nU3tsgyrN1RbUlk4BwJTjfnlhLxK4OSWOlXzJovu7+fh2mq8YydI9uv1ZtA7XKZL2unVFnTf8qd9pvMOpln86n7EKXb1nF/PnWtq7g3DPmuHmQ65QhFmwbITHtgwUHGQLngICm3HCNq2WeJtH07p0JAJmdr30Mkv400k6IoqJqE2a5vJiz+1iVYN0tb8RcKJ874tG6KBjLXWdtKMOz6YdXENFjLS6hlPbXg84a2oJiN4bH9ZIa9wlAvRt0/lHQ8rv3XqV8boreYrJFrSLvC5tdHDUirDv9kdQB8q+TmMe2WCKrYGbwVj9zfDRbUpjBRurp/siYgK1Ankbjwm3O2J9DdWQQzRWQb4TRqM5BtSrJXmGz1DVejz4oeQWYI7Uup14VS/kGW2O8LgvTWzMDm117sJ/CmvENgDmSQ9ZOOFIYtV2rSKobMxqQZSD7miB6Nhm8wCH075SOagp43JFhRCRMsHvCzwrf+3fJot0BRS3lof/fXZHxFx7TQrarwgvKW1p8QyE/zIMDgDlkfspDyt+acNlyLeGA5fj43mXDcut+VL+bJ4+tXRPCP8AvHAc+l/aT2Lf1wrT//G4T1/++GcjzpSgbuCPm/WbZshRtH67DqmiL63dAdr9ck3OF3W3x3dJB/eKh7eeI1syKaskDO3U6LkQzGuxasRjX5lv3z52YZ/U3YPcWOuEFn6xvnNYVuNunrjnWh7bcWTL4DfapmWCAavyqp//+aApJn+S9m0L9RiF0np/SMrYlGb9eKd+k0zEOwLAmQ8Bav30wcclxcQfbV8cYY3RIFH88blEhiX41FoReQ06NTK4v8nqLeBf6B3wWeUZbnuGeq/400L3/iLHRKqr9FBCAgxg/xiYRYy3iR3EvQRbIV6+ySDXE5Nf7cEr9KAaSWBzRxlA+++TMT+DsHeGJJDiyv3s9W2v3aXJDx9ChB7j6ro3uH9wu5wtAOIZR7JDP6PzMQOIZ4lmpp/Jo3kHDLnK72I8ez/bevgf+SDHatYxR81ROAoqfo2d8V9XQHJ+/bPhLqbzR++htOOT8PAucdxMFxGWw9He/dnh1sgBfvnNgE+y1vFcWJJKA1c4L/Q569pT8VwIVWNDgV1y+bFDn/GNx0DJ6BVC97TNBqbNvY/o/kcBo2KS8xleoCIuQxMRwR3NzQNXc5C3vmCxk2sm4oQA903MNit7zVwnIlmv3RSm9mFAmGWG4ltB1ZOiznCKrX6KRDta27Za7bQa/3a1jjwJbk+dsx8l4h174yFKorvAY0/qJf8dbSstFYG0dG0WEkhCOjOm9NzsC08I+7HyA/ghYmH0OQRc555I094+SmsdyVordhxeS8Jv0an2Lv02yGj6iVjrg/+Xu5M1M6sfl+M0bbzTCxacOs/DeagjptYHki4H64QWDwIEEsHrfWs/DvlJs2XpalKHT1jck4TJWssGyPrbr3oOMWjRTBVr1fCFVLuQIKTQ975ts8Ea6JJukLGJxCUr0Ei+20dDnHfJrpiJEAO0qO+R2UDbjvV72EVWGTkb6dH3J1HQcoYQ9GEwA4TaIcSwu6mHFwZf+y07SeI/C6MUu15Gxn3DUwuxxivOLoQxrmnVLoPlGIf/xQiYBW2NCwqStkMcCkRlZOzZpaSeW8ywKz4mNsCVvwqcatlFXYcpOFhDW8M9bI3/dljpoTfvuM0qMNri5A+Tp6zXNLOtc2MAruehaeSXQqvPrsiPvyBciy3uvFHQBpR550cF6bWfRluRiuT92eEVkLklrYMFqBr5eUz+o/PJZ7PZL02CL5nb/KVu/MSwc6W/VRet2H8M6ccKA//SBfZ4CHzK+IHpYoArMGXhje1y87ZJea+gJ7g8xlrvMIdoqayWYuhcgtJZhrF/xN5eQu/ZcQ+JrjYNGXED9BX8KPIY+/ewUlv2+FdRg50QhXFz9/Mk1WtPeA4Ubq5GdNiodmPEIparAoX6I7NpHHqz68/jwjw+n7Q89OjqwdVk1rgzpY8GEgsiIcSIZWjF0qwbYdrmFZJtYU4OMk6GcRnpy2ptlv+Com9046GZvz1dqb+tWoLxof/c5oSuzrg9byC6EcakUaunBsJ879H/g7+7+vPoV/5YI2F7agNCxCC0PcV9E5nLUNx+sM59c3YrGQfv9T5Me5MLH7JzPg/T+Aw5F6lAJ/sTqBa29sdidkiH6We0TFxT59aDpXBO3s00PZt6jUzM4jFEqYnrpWBhECq04vGjLMZl+/gmt8RmdDfX0ieUrgNn5bArpC0PMCtwFa5q4uOZJgyHmBhpiHm440Ly6V9n60ApU5wYVc2XSlzJQsIlyP6TNbUqkllZhG5oFnCL4G4JOycN0pZQw6VOFHFRG8Xv5D49vWKXcpvfaKiBOnqcKF6UDSqwqmJ3Nm4AUjbNLANq85MPHDyAeVyRp9FNJI/cGq6/I905DeSOXxG0lc843a0Uqkg8+xCqIPgUYt+bYw97dm73WardNgp/XZzoxNrNeEwFrYoHq7BWPK51hoGN9sKbwIGdDGCheTrH9WG9FLakCajfw5+K8oJ3MSSeP6Fk5OHrDUmMfgZMxvsx1BwZc/LTJ2+oEJQRuF6Xwfl50umKHlmMFYPmn+XzYN7x0x7ru78vgFfCSkEvkFCd2Mbj55d206f17Lj7Hcuv40dvY4NMXdkB+ZkhTXrKv450FNrGg7guDPxfvAU3YLK79AgVwmvC5P/B3jSk9XkG9A/P94sGrLztI7tCrq3i6kwf1ka1Dug/s5iuYcqEUk8qwxv3H3JmAY7W62Cl3qduK3FOJxb2eH6uMy/C7S59t/QHuqPmeKb1DzK/B9HkdrGrzbagCg5uNIWzIqhBvMj5pbHy6zNk1iOmKbS4zPBe89JwxGuhRtTFxzcr0XXwUDyZveHCrz0gZ/O/+TPC/zuCChfdkmZjQH8QblLC+QN/AoAae30WJf1dL8vaqvgn76rPvT7gwHDdfzXu/znSHDwMUDLogjvLM4dDF4u2wLnOxYedL9UifxRj4Kd9tprnVd/yF8BhH6XE+WQ1HL5lJ+qVefkLPMmeHoQcxax0wuUGY0Muwpj/qNEzNIx3WXhcBq7gUB+0yXXjKH++s9186xbByLLbL2jAx1+euQbGChwphh+X5xs4H0aYDQkzKq5eyF8XLFYt9cc8FQPRjwm042wXuanDMMk7uWIw6QN4OautF483Rt5FG5wL/UWVW2lUfmG/Xyva0IRaRDgmJVNWoj0YPpJO/zZYyc7DakeS8V8rU5G0AZxHj+Z3N5PVLrg5NB7EhrKxU4AaXih55N9evX4L1iHqE/4+Y5rXjWJmu+7ivfULRvoHn8wMRP+uKUfTOLjD4GBbuu8M+iDoohkeDVOJT4KvEePC+nYZZX5zP2L7MO5UUcEfCGa6/d7makmIxRLQG9G/tDqF4RyJLDWwxcIETzBUBG4pYrS45B2/CKXDGFxC/5kjbJ6+yp+3XBi7rg6/5WHBu8esNvoZ/sjI3qGbsXvu/9KXshKUyO3irQ9/KTE+8PGfd/n/i/DsA+Pr/8uDp2NVlu/0FcGwFd4vBGTZv6mBpZORbxJoELPowgBkUnQ8uMYif42irW8nceaNAn2wUCn6MwhOJKwGBOJGiKW0TRWmjA7usPAKRVKKp4IclyhdJQSzFWrm4SoUZX8hChejab5IqtrCIdezCnvjAG/eVGHQvAAs//PTRZ7uqNVtPIkaJOEOeepsRbI05uHKF42vXUTA1ktQYb0dYTUPtWaAskIW9YLR6gvMjT1fNFmoGB4SGm0pII1vebNAzgMMhAGCvP0WBolkXjDGbgmvn3HRVUah580BolPNOSKfLrxvs9NxmQefYnfMxiptYda9gTSf1pCu1DduLwH1J+N4FNOj4ejpZwUmaelyCMjWVWC2Wy5XudkRvPxpndNjSbkVji85ex/fYUUakJaZgHH2LMN1O67RNIt27ai9SXyLavcZ4jAvvUSqPKgpSnZ7GJQpAcKcUa5Vy3JT1doMSIpQ44EgRI0qMBHJxTCEyKCVIE0NByVSSFIliKUVIgwfHUUqTplJWMaM4Zrty5soTDl0Cj9OlSpvpwcwWoKNiI2HhAz8KmnHkB1MoKSURaFWhTTAS/NSoiObpO0PfZVaplLo1JcZOI0biNNNFxiyNrM2GLSqYHyWHoDN4vGuiFD5tphUDtNAuBVORuxLFMzWilSlWmu3b9LGkSZ0SF2PIfwxpK7kUTKU0bSojwqkSIWancsKHIKEI6G048TQR/SVILn7iz4+As+Fc/I7ore6of4mlPMmKqgndMC3bcT0fQIQJZVxIpY0NwihO0iwvyqpu2q4fxmle1m0/zut+3u93HgkZjAKBoqKhY2BiCcDGwcXDJyAkIiYhFShIsBAya4UKIxce6eiEY2VSBgAECoMjkCg0Bg+LY58bgQEIFAZHIFGsuTMAgcLgCCQKjcHD4tjnQWAAAoXBEUgUay4EBiBQGByBZMVx7HFpPZPA7HOERpFtk32gyR5HsuI2bHkM2/MYXFh00dY0lSFaQdEm9K1a5EUfbP0AuwYn2sfIA47M6J8L) format('woff2');font-weight:400;font-style:normal;font-display:swap}\nhtml[data-industrial-acid]{--acid-lime:#c5fa31;--acid-blue:#2536ed;--acid-ink:#121711;--acid-paper:#f0f0e6;--acid-header-height:clamp(112px,21vh,var(--acid-header-max,216px));--acid-display:'Industrial GRID','Arial Black','Microsoft YaHei',sans-serif;--acid-mono:'Industrial SIGNAL','Cascadia Code',Consolas,'Microsoft YaHei',monospace;--acid-rule:var(--dsw-alias-border-l4);--dsh-frame-overlay-top:calc(var(--dsh-frame-chrome-top,0px) + var(--acid-header-height) + 20px)}\nhtml[data-industrial-acid] body{--acid-rule:var(--dsw-alias-border-l4,#121711);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}\n/* Keep the native grid, column widths, resizers and caption buttons. */\nhtml[data-industrial-acid] .mP3x-q_frame{box-sizing:border-box;padding-top:calc(var(--dsh-frame-chrome-top,0px) + var(--acid-header-height));grid-template-rows:minmax(0,1fr)}\nhtml[data-industrial-acid] .mP3x-q_centerCol{border-radius:0;border-left:1px solid var(--acid-ink)}\nhtml[data-industrial-acid] .mP3x-q_handle{top:calc(var(--dsh-frame-chrome-top,0px) + var(--acid-header-height))}\n.acid-masthead{box-sizing:border-box;position:fixed;z-index:21;top:var(--dsh-frame-chrome-top,0px);left:0;width:100%;height:var(--acid-header-height);display:grid;grid-template-columns:minmax(0,76fr) minmax(0,24fr);border-bottom:1px solid var(--acid-sidebar-rule);pointer-events:none!important}\n.acid-wordmark{color:var(--acid-masthead-fore);background:var(--acid-masthead-bg);min-width:0;display:flex;align-items:center;overflow:hidden}\n.acid-wordmark svg{display:block;width:100%;height:100%}\n.acid-context{background:var(--acid-context-bg);color:var(--acid-context-fore);border-left:1px solid var(--acid-sidebar-rule);padding:clamp(10px,1.4vw,22px);display:flex;flex-direction:column;min-width:0;justify-content:space-between;overflow:hidden}\n.acid-meta{font:clamp(10px,1.1vw,15px)/1.2 var(--acid-mono);letter-spacing:.065em;white-space:nowrap}\n.acid-context-number{font:900 clamp(52px,9vh,116px)/.88 var(--acid-display);font-synthesis:none;letter-spacing:.025em;white-space:nowrap;color:var(--acid-context-number)}\n.acid-context-title{font:clamp(12px,1.5vw,22px)/1.2 var(--acid-mono);overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:anywhere;word-break:break-word}\n/* Day uses an acid navigation block; night limits bright accents to controls. */\nhtml[data-industrial-acid] [data-slot=sidebar]{--dsw-alias-label-primary:var(--acid-sidebar-fore);--dsw-alias-label-primary-dimmed:var(--acid-sidebar-fore);--dsw-alias-label-secondary:var(--acid-sidebar-secondary);--dsw-alias-label-tertiary:var(--acid-sidebar-tertiary);--dsw-alias-label-caption:var(--acid-sidebar-tertiary);--dsw-alias-interactive-bg-hover:var(--acid-sidebar-hover);--dsw-specific-sidebar-nav-item-hover:var(--acid-sidebar-hover);--dsw-specific-sidebar-nav-item-active:var(--acid-sidebar-active);--dsw-alias-border-l1:var(--acid-sidebar-rule);--dsw-alias-state-business-primary:var(--acid-sidebar-fore);color:var(--acid-sidebar-fore)}\nhtml[data-industrial-acid] .wtg9ga_root{padding-top:12px;background:var(--acid-sidebar-bg)}\nhtml[data-industrial-acid] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_logoRow{height:28px;margin:0 0 6px;padding:0;overflow:visible}\nhtml[data-industrial-acid] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_brand{display:none}\nhtml[data-industrial-acid][data-windows-titlebar] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_logoRow{height:0;margin:0}\nhtml[data-industrial-acid] .wnFoaW_sessionRow.wnFoaW_selected{background:var(--acid-sidebar-active);color:var(--acid-sidebar-active-fore);--dsw-alias-label-caption:var(--acid-sidebar-active-fore);--dsw-alias-label-secondary:var(--acid-sidebar-active-fore);--dsw-alias-label-tertiary:var(--acid-sidebar-active-fore)}\nhtml[data-industrial-acid] .wnFoaW_sessionRow.wnFoaW_selected .wnFoaW_title{color:var(--acid-sidebar-active-fore)}\nhtml[data-industrial-acid] .wtg9ga_newSession{background:var(--acid-sidebar-new-bg);color:var(--acid-sidebar-new-fore);border:1px solid var(--acid-sidebar-rule);border-radius:2px;font-weight:700}\nhtml[data-industrial-acid] .wtg9ga_newSession:hover{background:var(--acid-blue);color:var(--acid-blue-fore)}\nhtml[data-industrial-acid] .wtg9ga_panelActive,html[data-industrial-acid] .wtg9ga_panelEntryActive{background:var(--acid-sidebar-active);color:var(--acid-sidebar-active-fore);--dsw-alias-label-primary:var(--acid-sidebar-active-fore)}\nhtml[data-industrial-acid] [data-slot=sidebar] [aria-current=page],html[data-industrial-acid] [data-slot=sidebar] [aria-selected=true]{color:var(--acid-sidebar-active-fore);background:var(--acid-sidebar-active)}\nhtml[data-industrial-acid] .wtg9ga_regionArea{border-top:1px solid var(--acid-sidebar-rule);margin-top:12px;padding-top:12px}\nhtml[data-industrial-acid] .wtg9ga_footArea{border-top:1px solid var(--acid-sidebar-rule);padding-top:8px}\n.acid-sidebar-signature{width:100%;color:var(--acid-sidebar-signature);padding:8px 0 2px;box-sizing:border-box}\n.acid-sidebar-signature strong{font:900 clamp(26px,3vw,50px)/.92 var(--acid-display);font-synthesis:none;letter-spacing:-.025em;display:block}\n.acid-sidebar-signature-base{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:8px;font:10px/1.3 var(--acid-mono)}\n.acid-stripes{width:64px;height:15px;background:repeating-linear-gradient(115deg,transparent 0 5px,var(--acid-sidebar-signature) 5px 10px)}\n/* Hero headline remains locale-owned. The English display line is decorative. */\nhtml[data-industrial-acid] [data-slot=conversation] [class$=_hero]{min-height:0}\n.acid-hero-mark{width:56px;height:60px;background:var(--acid-lime);color:var(--acid-accent-fore);display:flex;flex-direction:column;justify-content:space-between;padding:6px;box-sizing:border-box;font:900 24px/1 var(--acid-display);font-synthesis:none;flex:none}\n.acid-hero-bars{height:15px;background:repeating-linear-gradient(115deg,transparent 0 5px,var(--acid-accent-fore) 5px 10px)}\nhtml[data-industrial-acid] .WOwLGG_headline{font-size:clamp(23px,3.2vw,50px);font-weight:900;letter-spacing:-.04em;line-height:1.2;justify-content:flex-start}\nhtml[data-industrial-acid] [data-slot='conversation.hero.brand.mark']{color:var(--acid-accent-fore)}\nhtml[data-industrial-acid] .WOwLGG_stack:after{content:'NEW\\a SESSION';white-space:pre;display:block;font:900 clamp(38px,6vw,88px)/.92 var(--acid-display);font-synthesis:none;letter-spacing:-.035em;color:var(--dsw-alias-label-primary);align-self:flex-start;margin-top:16px;border-bottom:1px solid var(--acid-rule);padding-bottom:12px}\nhtml[data-industrial-acid] :is(.RlGAzG_card,[data-composer-card=true]){border:1px solid var(--acid-rule);box-shadow:none;border-radius:2px}\nhtml[data-industrial-acid] :is(.RlGAzG_primary,.GRgSLq_primary){border-radius:2px;background:var(--acid-blue);color:var(--acid-blue-fore);width:40px;height:40px}\nhtml[data-industrial-acid] :is(.RlGAzG_add,.GRgSLq_add){border-radius:2px;border:1px solid var(--acid-rule)}\nhtml[data-industrial-acid] :is(.RlGAzG_input,[data-composer-input=true]){line-height:1.65}\nhtml[data-industrial-acid] [data-slot='conversation.session.header']{border-bottom:1px solid var(--acid-rule)}\nhtml[data-industrial-acid] [data-slot='conversation.session.tabs']{font-family:var(--acid-mono)}\n/* Native file/changes cards branch on the application's dark-mode attribute.\n   Resolve their local fills from the skin's canvas tokens instead. */\nhtml[data-industrial-acid] body :is(.flL80G_root,.K5rwea_root){--deliverable-fill:var(--dsw-alias-bg-layer-1);--deliverable-hover:var(--dsw-alias-interactive-bg-hover)}\nhtml[data-industrial-acid] body :is(.kuvljq_card,.HOHHba_card){--changes-fill:var(--dsw-alias-bg-layer-1);--changes-hover:var(--dsw-alias-interactive-bg-hover)}\nhtml[data-industrial-acid] body :is(.flL80G_fileIcon,.K5rwea_fileIcon,.kuvljq_tile,.HOHHba_tile){background:var(--dsw-alias-bg-base)}\n/* OS application icons are image assets; a dark tile keeps white glyphs visible. */\nhtml[data-industrial-acid] :is(.flL80G_actions,.K5rwea_actions) .WgQWqa_appIcon{background:var(--acid-ink);padding:2px;border-radius:1px}\nhtml[data-industrial-acid] ._0Fr0Ha_arrow{background:var(--dsw-specific-selector);color:var(--dsw-alias-label-primary)}\nhtml[data-industrial-acid] ._0Fr0Ha_arrow:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-solid)}\nhtml[data-industrial-acid] .md-code-block{--dsw-alias-markdown-code-block:#121711;--dsw-alias-markdown-code-block-banner:#121711;--dsw-alias-label-primary:#f0f0e6;--dsw-alias-label-secondary:#cbd5bf;--dsw-alias-label-tertiary:#a4b397;--shiki-light:#f0f0e6;border-left:5px solid var(--acid-lime);border-radius:2px}\nhtml[data-industrial-acid] .md-code-block pre code{font-family:var(--acid-mono);color:inherit}\nhtml[data-industrial-acid] .md-code-block .shiki span{color:var(--shiki-dark,inherit)!important}\nhtml[data-industrial-acid] .WOwLGG_previewBadge{border-radius:1px;background:var(--acid-blue);color:var(--acid-blue-fore)}\n/* Plugins stay a native, searchable/configurable list. */\nhtml[data-industrial-acid] .V7pFBG_page{padding:clamp(18px,2vw,30px);width:100%;max-width:none;box-sizing:border-box;gap:20px}\nhtml[data-industrial-acid] .V7pFBG_pageHead{padding-top:0}\nhtml[data-industrial-acid] .V7pFBG_page>*{max-width:none}\nhtml[data-industrial-acid] .V7pFBG_pageTitle{font-size:18px;font-weight:700;line-height:1.3}\nhtml[data-industrial-acid] .V7pFBG_pageTitle:before{content:'PLUGINS';display:block;font:900 clamp(32px,4.7vw,66px)/1.05 var(--acid-display);font-synthesis:none;letter-spacing:-.025em;margin-bottom:8px}\nhtml[data-industrial-acid] .V7pFBG_cards{counter-reset:acid-plugins}\nhtml[data-industrial-acid] .V7pFBG_card{position:relative;counter-increment:acid-plugins;border-radius:0;border-bottom:1px solid var(--acid-rule);margin:0}\nhtml[data-industrial-acid] .V7pFBG_card:before{content:counter(acid-plugins,decimal-leading-zero);position:absolute;left:0;top:18px;font:18px/1 var(--acid-mono);color:var(--dsw-alias-label-secondary);pointer-events:none}\nhtml[data-industrial-acid] .V7pFBG_cardHead{padding:10px 4px 10px 44px}\nhtml[data-industrial-acid] .V7pFBG_cardIcon{border:1px solid var(--acid-rule);border-radius:2px}\nhtml[data-industrial-acid] .V7pFBG_cardTitle{font-weight:700;font-size:16px}\nhtml[data-industrial-acid] .V7pFBG_card:hover{background:var(--acid-blue);--dsw-alias-label-primary:var(--acid-blue-fore);--dsw-alias-label-secondary:var(--acid-blue-fore);--dsw-alias-label-tertiary:var(--acid-blue-fore);color:var(--acid-blue-fore)}\nhtml[data-industrial-acid] .V7pFBG_card:hover:before{color:var(--acid-blue-fore)}\nhtml[data-industrial-acid] .V7pFBG_addButton{border-radius:2px;background:var(--acid-blue);color:var(--acid-blue-fore);height:38px}\n/* Keep native dialogs and their focus/close handling. */\nhtml[data-industrial-acid] .AnXs9G_overlay{box-sizing:border-box;align-items:flex-start;padding-top:calc(var(--dsh-frame-chrome-top,0px) + var(--acid-header-height) + 20px);padding-bottom:24px}\nhtml[data-industrial-acid] .AnXs9G_mask{top:calc(var(--dsh-frame-chrome-top,0px) + var(--acid-header-height))}\nhtml[data-industrial-acid] .AnXs9G_panel{width:1050px;height:min(800px,calc(100vh - var(--dsh-frame-chrome-top,0px) - var(--acid-header-height) - 44px));border:1px solid var(--acid-rule);border-radius:2px;display:grid;grid-template-columns:220px minmax(0,1fr);grid-template-rows:72px minmax(0,1fr)}\nhtml[data-industrial-acid] .AnXs9G_nav{background:var(--acid-settings-nav-bg);color:var(--acid-settings-nav-fore);width:auto;padding:12px;counter-reset:acid-settings;grid-column:1;grid-row:2;min-height:0}\nhtml[data-industrial-acid] .AnXs9G_navTitle{color:var(--dsw-alias-label-primary);font-family:var(--acid-mono);position:absolute;top:0;left:0;height:72px;box-sizing:border-box;width:calc(100% - 220px);display:flex;align-items:center;padding:0 20px;z-index:1;pointer-events:none}\nhtml[data-industrial-acid] .AnXs9G_content{display:contents}\nhtml[data-industrial-acid] .AnXs9G_navCell{color:var(--acid-settings-nav-fore);border-radius:2px;min-height:44px;counter-increment:acid-settings;padding-left:10px}\nhtml[data-industrial-acid] .AnXs9G_navCell:before{content:counter(acid-settings,decimal-leading-zero);font:14px/1 var(--acid-mono);margin-right:4px}\nhtml[data-industrial-acid] .AnXs9G_navCell.AnXs9G_active{background:var(--acid-lime);color:var(--acid-accent-fore)}\nhtml[data-industrial-acid] .AnXs9G_navCell:hover:not(.AnXs9G_active){background:var(--acid-settings-nav-hover)}\nhtml[data-industrial-acid] .AnXs9G_header{height:auto;min-height:72px;border-bottom:1px solid var(--acid-rule);align-items:center;padding:14px 16px;grid-column:1/-1;grid-row:1}\n.acid-settings-title{display:flex;align-items:baseline;flex-wrap:wrap;gap:10px}\n.acid-settings-title strong{font:900 clamp(23px,3vw,38px)/1 var(--acid-display);font-synthesis:none}\n.acid-settings-title span{font:14px/1.4 var(--acid-mono)}\nhtml[data-industrial-acid] .AnXs9G_options{padding-top:6px;grid-column:2;grid-row:2;min-height:0}\nhtml[data-industrial-acid] .v01cdW_themeCube{padding:12px 14px;border:1px solid var(--acid-rule);border-radius:2px}\nhtml[data-industrial-acid] .v01cdW_themeCube[aria-pressed=true]{background:var(--acid-lime);color:var(--acid-accent-fore);border:2px solid var(--acid-blue)}\n.acid-setting-row{display:flex;gap:20px;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:1px solid var(--dsw-alias-border-l2);font-size:14px}\n.acid-setting-row label{font-weight:600}.acid-setting-row p{margin:4px 0 0;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);max-width:420px}\n.acid-setting-row select{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);border:1px solid var(--acid-rule);border-radius:2px;font:inherit;padding:8px;min-width:130px}\n.acid-footer{width:100%;min-width:0}\n.acid-mode-switch{display:flex;gap:3px;padding:10px 0 4px;flex-wrap:wrap}\n.acid-mode-switch button{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:28px;flex:1;padding:4px 5px;background:transparent;color:var(--acid-sidebar-fore);border:1px solid var(--acid-sidebar-rule);border-radius:2px;font:11px/1.3 var(--dsw-font-family);cursor:pointer;white-space:nowrap}\n.acid-mode-switch button:hover{background:var(--acid-sidebar-hover)}\n.acid-mode-switch button[aria-pressed=true]{background:var(--acid-sidebar-active);color:var(--acid-sidebar-active-fore);border-color:var(--acid-sidebar-active-fore)}\n.acid-mode-switch-rail{flex-direction:column;align-items:center}\n.acid-mode-switch-rail button{width:28px;flex:none}\n.acid-appearance-settings{padding-bottom:16px;border-bottom:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}\n.acid-appearance-settings .acid-setting-row{border-bottom:0;padding-bottom:12px}\n.acid-palette-head{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:2px}\n.acid-palette-head strong{font:14px/1.5 var(--acid-mono)}\n.acid-palette-head p{font-size:12px;color:var(--dsw-alias-label-secondary);margin:4px 0 10px}\n.acid-palette-head button,.acid-palette-presets button{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:2px;padding:6px 10px;min-height:30px;cursor:pointer;font:12px/1.4 var(--dsw-font-family)}\n.acid-palette-head button:hover,.acid-palette-presets button:hover{background:var(--dsw-alias-interactive-bg-hover)}\n.acid-palette-presets{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 14px}\n.acid-palette-presets button{display:inline-flex;align-items:center;gap:7px}\n.acid-palette-presets button[aria-pressed=true]{border-color:var(--acid-accent-display);box-shadow:inset 0 -2px var(--acid-accent-display)}\n.acid-preset-dot{display:inline-block;width:12px;height:12px;border:1px solid var(--dsw-alias-border-l2);flex:none}\n.acid-palette-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px}\n.acid-color-field{min-width:0}\n.acid-color-field label{display:block;font-size:12px;margin-bottom:5px}\n.acid-color-inputs{display:flex;gap:7px;align-items:stretch}\n.acid-color-inputs input[type=color]{box-sizing:border-box;width:42px;height:32px;padding:2px;border:1px solid var(--dsw-alias-border-l2);border-radius:2px;background:var(--dsw-alias-bg-layer-1);flex:none;cursor:pointer}\n.acid-color-inputs input[type=color]::-webkit-color-swatch-wrapper{padding:0}.acid-color-inputs input[type=color]::-webkit-color-swatch{border:0;border-radius:0}\n.acid-color-inputs input[type=text]{box-sizing:border-box;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:2px;padding:4px 8px;min-width:0;width:100%;font:12px/1.5 var(--acid-mono)}\n.acid-color-inputs input[aria-invalid=true]{border-color:var(--dsw-alias-state-error-primary)}\n.acid-palette-preview{display:flex;align-items:center;gap:8px;min-height:44px;border:1px solid var(--dsw-alias-border-l2);padding:7px 10px;margin-top:14px;box-sizing:border-box;font:16px/1.4 var(--acid-mono)}\n.acid-palette-preview strong{margin-right:auto}.acid-palette-preview span{padding:2px 10px;font-family:var(--acid-display);font-weight:900;font-synthesis:none}\n.acid-contrast-note{margin:7px 0 0;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary)}\nhtml[data-industrial-acid][data-industrial-mode=night] .mP3x-q_centerCol{border-left-color:var(--acid-sidebar-rule)}\nhtml[data-industrial-acid][data-industrial-mode=night] .acid-masthead{border-bottom:2px solid var(--acid-masthead-fore)}\nhtml[data-industrial-acid][data-industrial-mode=night] .wnFoaW_sessionRow.wnFoaW_selected{box-shadow:inset 2px 0 var(--acid-sidebar-active-fore)}\n/* Real trajectory kinds, timing data and error statuses remain semantic. */\nhtml[data-industrial-acid] .haSm5q_table{font-family:var(--acid-mono)}\nhtml[data-industrial-acid] .haSm5q_toolAmber,html[data-industrial-acid] .haSm5q_subtoolAmber{background:var(--acid-lime);color:var(--acid-accent-fore);border-radius:1px}\nhtml[data-industrial-acid] .haSm5q_assistantVioletBright{background:var(--acid-blue);color:var(--acid-blue-fore);border-radius:1px}\nhtml[data-industrial-acid] .haSm5q_table tr[data-kind=tool],html[data-industrial-acid] .haSm5q_table tr[data-kind=subtool]{border-bottom:1px solid var(--dsw-alias-border-l1)}\nhtml[data-industrial-acid] .haSm5q_table tr[data-kind=tool]:hover{background:var(--dsw-alias-interactive-bg-hover)}\nhtml[data-industrial-acid] .ZNyiNW_span[data-timeline-span=message]{--trajectory-assistant-decoding-color:var(--acid-blue);--trajectory-assistant-ttft-color:color-mix(in srgb,var(--acid-blue),white 55%)}\nhtml[data-industrial-acid] .ZNyiNW_span[data-timeline-span=tool],html[data-industrial-acid] .ZNyiNW_span[data-timeline-span=subtool]{background:var(--acid-lime);box-shadow:inset 0 0 0 1px var(--acid-ink)}\n@media(max-width:900px){html[data-industrial-acid]{--acid-header-height:clamp(96px,18vh,148px)}.acid-masthead{grid-template-columns:76fr 24fr}.acid-context{padding:10px}.acid-context-number{font-size:clamp(35px,7vh,66px)}.acid-meta{font-size:9px;letter-spacing:0}.acid-context-title{font-size:11px}.acid-sidebar-signature strong{font-size:30px}html[data-industrial-acid] .AnXs9G_panel{grid-template-columns:176px minmax(0,1fr);max-width:calc(100vw - 24px)}}\n@media(max-height:650px){html[data-industrial-acid]{--acid-header-height:112px}.acid-context-number{font-size:60px}.acid-hero-mark{height:40px;width:40px;font-size:19px}html[data-industrial-acid] .WOwLGG_stack:after{font-size:38px;margin-top:8px}.acid-sidebar-signature{display:none}}\n@media(prefers-reduced-motion:reduce){html[data-industrial-acid] .acid-masthead *,html[data-industrial-acid] .acid-sidebar-signature *{animation:none;transition:none}}\n/* v3d-more-identity */\nhtml[data-industrial-acid] .acid-palette-swatch{background:linear-gradient(135deg,var(--acid-lime) 50%,var(--acid-blue) 50%)}\n/* Solid menu surfaces avoid Electron backdrop compositing over the fixed MORE drawer. */\nhtml[data-industrial-acid] [data-menu-material]{--dsw-menu-backdrop-filter:none;background:var(--dsw-specific-menu);color:var(--dsw-alias-label-primary)}\n\n/* Approved planar shell, scoped to the skin. Native content and behavior remain in place. */\nhtml[data-industrial-acid]{--acid-native-clearance:0px;--acid-header-height:128px;--dsh-frame-chrome-top:0px!important;--dsh-windows-titlebar-height:0px!important;--acid-fx-color:var(--acid-accent-display)}\nhtml[data-industrial-acid] .mP3x-q_frame{padding-top:calc(var(--acid-header-height) + var(--acid-native-clearance))}\nhtml[data-industrial-acid] .mP3x-q_frame:before{display:none}\nhtml[data-industrial-acid] .mP3x-q_handle{top:calc(var(--acid-header-height) + var(--acid-native-clearance))}\nhtml[data-industrial-acid] .mP3x-q_centerCol{border-left:1px solid var(--acid-rule);position:relative}\nhtml[data-industrial-acid] .acid-masthead{top:0;height:calc(var(--acid-header-height) + var(--acid-native-clearance));padding-top:var(--acid-native-clearance);grid-template-columns:minmax(240px,1fr) minmax(140px,190px) minmax(220px,1fr) 48px;pointer-events:auto!important;-webkit-app-region:drag;border-bottom:1px solid var(--acid-accent-display);padding-right:max(12px, env(titlebar-area-width, 0px));box-sizing:border-box}\nhtml[data-industrial-acid] .acid-masthead[data-native-controls=false]{grid-template-columns:minmax(280px,1fr) minmax(300px,460px) 48px}\nhtml[data-industrial-acid] .acid-masthead button{-webkit-app-region:no-drag}\n/* The desktop host draws macOS traffic lights at (16,18) above the page. Without a band the\n   masthead paints underneath them, and the drag region swallows the clicks. The band is 34px,\n   the lower edge of the buttons plus a small margin. */\n.acid-mac-native-slot{display:none}\nhtml[data-industrial-acid][data-platform=darwin]:not([data-fullscreen]){--acid-native-clearance:34px}\nhtml[data-industrial-acid][data-platform=darwin]:not([data-fullscreen]) .acid-mac-native-slot{display:block;position:fixed;top:0;left:0;width:80px;height:34px;z-index:91;-webkit-app-region:no-drag}\nhtml[data-industrial-acid] .acid-wordmark{padding:18px 27px;gap:19px;background:var(--acid-lime);color:var(--acid-accent-fore);position:relative;isolation:isolate}\n.acid-wordmark:after{content:'';position:absolute;right:0;top:0;width:18px;height:100%;pointer-events:none;z-index:2;background:linear-gradient(to bottom,var(--acid-context-bg,var(--acid-lime)) 0 18px,transparent 18px 52%,var(--acid-context-bg,var(--acid-lime)) 52% 65%,transparent 65%)}\nhtml[data-industrial-acid][data-industrial-mode=night] .acid-wordmark:after{background:linear-gradient(to bottom,var(--acid-ws-context,var(--acid-context-bg)) 0 18px,transparent 18px 52%,var(--acid-ws-context,var(--acid-context-bg)) 52% 65%,transparent 65%)}\nhtml[data-industrial-acid] .acid-wordmark{isolation:isolate;overflow:visible}\nhtml[data-industrial-acid] .acid-wordmark-svg{position:relative;z-index:1}\n.acid-sidebar-toggle{width:32px;height:44px;flex:none;padding:7px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer}\n.acid-sidebar-toggle svg{width:100%;height:100%;stroke:currentColor;fill:none;stroke-width:1.25}\n.acid-brand-home{min-width:0;flex:1;display:flex;align-items:center;gap:20px;background:transparent;color:inherit;border:0;padding:0;cursor:pointer}\nhtml[data-industrial-acid] .acid-wordmark .acid-brand-symbol{width:78px;height:78px;fill:currentColor;flex:none}\n.acid-wordmark-svg{min-width:0;width:100%;max-width:600px;display:block}\n.acid-wordmark-svg>svg{width:100%;max-height:88px;display:block;color:inherit;fill:currentColor;font-weight:900;font-synthesis:none}\n.acid-menus{display:grid;grid-template-columns:1fr 1fr;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}\n.acid-menus button{min-width:0;padding:12px;display:flex;align-items:center;gap:9px;background:transparent;color:inherit;border:0;border-right:1px solid var(--acid-rule);font:12px var(--dsw-font-family);cursor:pointer}\n.acid-menus button>span:not(.acid-fx){font:10px var(--acid-mono);color:var(--dsw-alias-label-secondary)}\nhtml[data-industrial-acid] .acid-context{display:flex;flex-direction:row;align-items:center;gap:18px;padding:19px 25px;border:0;border-top:5px solid var(--acid-lime);background:var(--acid-context-bg);color:var(--acid-context-fore);text-align:left;cursor:pointer;position:relative;isolation:isolate}\n.workspace-counter{position:relative;flex:none;inline-size:2.5em;block-size:1em;font:900 72px/1 var(--acid-display);font-synthesis:none;color:var(--acid-context-number)}\n.workspace-index,.workspace-number-ghost{display:flex;gap:.015em;position:relative;font:inherit;line-height:1;letter-spacing:0;color:inherit;transition:none}\n.workspace-number-ghost{position:absolute;inset:0;pointer-events:none}\n.workspace-digit{display:block;flex:none;inline-size:.72em;block-size:1em;overflow:hidden;text-align:center}\n.workspace-glyph{display:block}.workspace-overflow{position:absolute;right:0;top:.1em;font-size:.28em;line-height:1}\n.workspace-detail{display:flex;flex-direction:column;gap:16px;flex:1;min-width:0}\n.workspace-detail .acid-meta{font:10px var(--acid-mono);letter-spacing:.08em;white-space:nowrap}\n.workspace-name-slot{position:relative;display:block;min-width:0;overflow:visible}\n.workspace-name-slot .acid-context-title,.workspace-name-ghost{display:block;width:100%;font:21px/1.25 var(--acid-mono);overflow:visible;white-space:normal;overflow-wrap:anywhere;word-break:break-word;text-overflow:clip}\n.workspace-name-ghost{position:absolute;inset:0;pointer-events:none}\n.acid-workspace-arrow{font:28px var(--acid-mono);color:var(--acid-context-fore)}\n.workspace-switch-line{position:absolute;bottom:10px;left:25px;right:25px;height:3px;background:linear-gradient(to right,var(--acid-context-number) 0 69%,transparent 69% 73%,var(--acid-blue) 73%);opacity:0;pointer-events:none}\n.acid-window-controls{display:grid;grid-template-rows:repeat(3,minmax(0,1fr));grid-template-columns:1fr;min-width:0;align-self:stretch;background:var(--dsw-alias-bg-base);border-left:1px solid var(--acid-rule);-webkit-app-region:no-drag;z-index:30}\n.acid-window-controls button{padding:0;width:100%;height:100%;min-height:0;color:var(--dsw-alias-label-primary);background:transparent;border:0;border-bottom:1px solid var(--acid-accent-display);font:18px/1 var(--acid-mono);cursor:pointer;-webkit-app-region:no-drag}\n.acid-window-controls button:last-child{border-bottom:0}.acid-window-controls button:last-child:hover{color:#fff;background:#c5352d}\n/* macOS keeps the system traffic lights in the top-left, underneath this masthead, and exposes\n   no window channel to the renderer. The caption column is drawn anyway so the controls sit in the\n   same place as on Windows; the host half drives them through the accessibility API. Closing uses\n   the renderer bridge, which needs no accessibility grant. */\n/* v3d: vertical caption column sticks to top-right on Windows titlebar */\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead{grid-template-columns:minmax(0,1fr) minmax(320px,1.15fr) 48px;padding-right:0}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-native-controls=true]{grid-template-columns:minmax(0,.7fr) minmax(90px,140px) minmax(0,1.3fr) 48px}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-menus button{white-space:nowrap;padding:8px}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-window-controls{display:grid;height:100%;border-left:1px solid var(--acid-accent-display);background:var(--dsw-alias-bg-base)}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-window-controls button{border-bottom-color:var(--acid-accent-display)}\nhtml[data-industrial-acid] [data-windows-menu]{display:none!important}\nhtml[data-industrial-acid] .wtg9ga_toggle,html[data-industrial-acid] .wtg9ga_brand{display:none!important}\nhtml[data-industrial-acid] .wtg9ga_logoRow{height:0!important;min-height:0!important;margin:0!important;padding:0!important}\nhtml[data-industrial-acid] .wtg9ga_root{padding-top:23px;--dsh-sidebar-inline-padding:16px}\nhtml[data-industrial-acid] .wtg9ga_newSession{height:52px;border-radius:0;margin-top:0!important;clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%)}\nhtml[data-industrial-acid] .wtg9ga_newSession:not(:disabled):hover{background:var(--acid-sidebar-new-bg);color:var(--acid-sidebar-new-fore)}\nhtml[data-industrial-acid] .wtg9ga_panelRow{border-radius:0;min-height:47px;margin-top:6px}\n/* The classic tree keeps most of its height for workspaces and conversations. */\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed):not(:has(>.wtg9ga_scrollRegion)){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:36px 36px minmax(0,1fr) auto;gap:6px;padding-top:12px;min-height:0}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_logoRow{display:none!important}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_newSession{grid-area:1/1;width:100%;height:36px;min-height:0;margin:0!important;padding:0 10px;clip-path:none;background:var(--acid-lime);color:var(--acid-accent-fore);border-color:var(--acid-lime);font-size:12px}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSessionShortcut{display:none}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_panelList{display:contents}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_panelRow{box-sizing:border-box;width:100%;height:36px;min-height:0;margin:0;padding:0 10px;gap:7px;font-size:12px}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_panelList>.wtg9ga_panelRow:nth-child(1){grid-area:1/2}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_panelList>.wtg9ga_panelRow:nth-child(2){grid-area:2/1}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_moreAnchor{grid-area:2/2;display:block;min-width:0}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_regionArea{grid-area:3/1/4/-1;margin-top:4px;padding-top:8px;min-height:0}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_footArea{grid-area:4/1/5/-1}\nhtml[data-industrial-acid] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_newSession{position:relative;top:auto;left:auto;margin-top:0!important}\nhtml[data-industrial-acid] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_panelList,html[data-industrial-acid] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_footArea{display:flex}\nhtml[data-industrial-acid] [data-acid-ordinal]:before{content:attr(data-acid-ordinal);font:10px var(--acid-mono);color:var(--acid-sidebar-secondary);margin-right:8px;flex:none}\n.acid-workspace-rail{display:flex;flex-direction:column;align-items:center;gap:4px;flex:1;min-height:0;width:36px;box-sizing:border-box;padding-bottom:8px;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;overscroll-behavior:contain}\n.acid-workspace-rail::-webkit-scrollbar{display:none}\n.acid-rail-workspace{display:inline-flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;width:36px;height:36px;padding:0;border:1px solid transparent;background:transparent;color:var(--acid-sidebar-fore);font:700 10px/1 var(--acid-mono);cursor:pointer}\n.acid-rail-workspace:hover{background:var(--acid-sidebar-hover)}\n.acid-rail-workspace[aria-pressed=true]{background:var(--acid-sidebar-active);color:var(--acid-sidebar-active-fore);border-color:var(--acid-sidebar-active-fore)}\n.acid-rail-workspace:focus-visible{outline:2px solid var(--acid-sidebar-fore);outline-offset:-2px}\n/* A colour picked in the workspace palette is the only workspace ink the classic layout paints;\n   the default identity palette would turn the monochrome list into ten competing swatches. */\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) [data-slot=\"sidebar.workspaces\"] [data-acid-ws-color]{box-shadow:inset 3px 0 0 var(--acid-ws-id)}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) [data-slot=\"sidebar.workspaces\"] [data-acid-ws-color][data-acid-ordinal]:before{color:var(--acid-ws-id)}\n.acid-rail-workspace[data-acid-ws-color]{color:var(--acid-ws-id);box-shadow:inset 0 -3px 0 var(--acid-ws-id)}\n.acid-rail-workspace[data-acid-ws-color][aria-pressed=true]{color:var(--acid-sidebar-active-fore)}\n/* The colour chip rides inside the row's own action cluster, so the two native buttons keep their\n   spacing: the cluster's own gap does the work and the chip only has to size itself. */\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) [data-slot=\"sidebar.workspaces\"] [data-acid-ws-chip]{box-sizing:border-box;flex:none;width:14px;height:14px;min-width:0;padding:0;background:transparent;border:1px solid var(--acid-sidebar-secondary);border-radius:2px;opacity:.65;cursor:pointer;transition:opacity .12s ease,border-color .12s ease}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) [data-slot=\"sidebar.workspaces\"] [data-acid-ws-chip]:hover,html[data-industrial-acid]:not([data-acid-sidebar=next]) [data-slot=\"sidebar.workspaces\"] [data-acid-ws-chip]:focus-visible{opacity:1;border-color:var(--acid-sidebar-fore);outline:none}\nhtml[data-industrial-acid]:not([data-acid-sidebar=next]) [data-slot=\"sidebar.workspaces\"] [data-acid-ws-chip][data-acid-ws-picked]{opacity:1;border-color:var(--acid-ws-id);background:var(--acid-ws-id)}\n.acid-sidebar-cut{height:88px;display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr .6fr;gap:5px;margin:20px 0 12px}\n.acid-sidebar-cut span{background:var(--acid-sidebar-signature);clip-path:polygon(0 0,100% 0,100% 58%,70% 58%,70% 100%,0 100%)}\n.acid-sidebar-cut span:nth-child(2){margin-top:24px}.acid-sidebar-cut span:nth-child(3){background:var(--acid-blue);margin-top:24px;clip-path:none}.acid-sidebar-cut span:nth-child(4){clip-path:polygon(0 0,100% 0,100% 100%,50% 100%,50% 45%,0 45%)}.acid-sidebar-cut span:nth-child(5){background:repeating-linear-gradient(to bottom,var(--acid-sidebar-signature) 0 3px,transparent 3px 7px);clip-path:none}\n.acid-mode-switch{gap:3px;padding:6px 0 4px}.acid-mode-switch button{border-radius:0;font-size:10px;min-height:30px}\n.acid-mode-switch button[aria-pressed=true]{background:var(--acid-sidebar-fore);color:var(--acid-sidebar-bg);border-color:var(--acid-sidebar-fore)}\n.acid-palette-shortcut{display:flex;align-items:center;gap:8px;width:100%;font:11px var(--dsw-font-family);background:transparent;color:var(--acid-sidebar-fore);border:1px solid var(--acid-sidebar-rule);padding:8px;margin-top:4px;cursor:pointer}\n.acid-palette-shortcut>span:last-child{margin-left:auto}.acid-palette-swatch{width:14px;height:14px;background:linear-gradient(135deg,var(--acid-lime) 50%,var(--acid-blue) 50%)}\nhtml[data-industrial-acid] .WOwLGG_stack:after,html[data-industrial-acid] .V7pFBG_pageTitle:before{content:none}\nhtml[data-industrial-acid] .WOwLGG_headline{justify-content:center;font-size:clamp(25px,3.2vw,47px);gap:16px}\nhtml[data-industrial-acid] .acid-hero-mark{width:56px;height:56px;padding:0;background:transparent;color:var(--dsw-alias-label-primary);fill:currentColor;display:block}\n/* Native command/attachment menus live inside the card and extend above it.\n   Paint the cut corner without clipping those interactive descendants. */\nhtml[data-industrial-acid] :is(.RlGAzG_card,[data-composer-card=true]){border-radius:0;clip-path:none}\nhtml[data-industrial-acid] :is(.RlGAzG_card,[data-composer-card=true]):after{content:'';position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;background:linear-gradient(135deg,transparent calc(50% - .5px),var(--acid-rule) calc(50% - .5px),var(--acid-rule) calc(50% + .5px),var(--dsw-alias-bg-base) calc(50% + .5px));pointer-events:none}\nhtml[data-industrial-acid] :is(.RlGAzG_card,[data-composer-card=true]) [data-trigger-menu]{max-height:var(--acid-composer-menu-height,400px)!important}\nhtml[data-industrial-acid] :is(.RlGAzG_primary,.GRgSLq_primary){background:var(--acid-lime);color:var(--acid-accent-fore);border-radius:0;clip-path:polygon(0 0,100% 0,100% 76%,76% 76%,76% 100%,0 100%)}\nhtml[data-industrial-acid] :is(.RlGAzG_add,.GRgSLq_add){border-radius:0}\nhtml[data-industrial-acid] .V7pFBG_card:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);--dsw-alias-label-primary:inherit;--dsw-alias-label-secondary:inherit;--dsw-alias-label-tertiary:inherit}\nhtml[data-industrial-acid] .V7pFBG_cardTitle{font-size:18px}.acid-settings-title{font:28px var(--dsw-font-family)}\nhtml[data-industrial-acid] .AnXs9G_panel{animation:acid-panel-in .36s cubic-bezier(.16,.8,.18,1) both}\nhtml[data-industrial-acid] .AnXs9G_options>*,html[data-industrial-acid] .V7pFBG_cardHead{animation:acid-layer-in .42s cubic-bezier(.16,.8,.18,1) both}\nhtml[data-industrial-acid] .AnXs9G_options>*:nth-child(2){animation-delay:45ms}html[data-industrial-acid] .AnXs9G_options>*:nth-child(3){animation-delay:90ms}\n.acid-dialog{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border:1px solid var(--acid-rule);width:min(660px,calc(100vw - 36px));max-height:calc(100dvh - 50px);padding:22px;box-sizing:border-box;box-shadow:7px 7px 0 color-mix(in srgb,var(--acid-lime),transparent 70%);animation:acid-panel-in .35s cubic-bezier(.16,.8,.18,1) both}\n.acid-dialog::backdrop{background:#000a;backdrop-filter:blur(4px)}\n.acid-dialog-heading{display:flex;align-items:center;justify-content:space-between;padding-bottom:16px;border-bottom:1px solid var(--acid-rule);margin-bottom:16px}.acid-dialog-heading h2{font:24px var(--dsw-font-family);margin:0}\n.acid-dialog-heading button{width:29px;height:29px;background:transparent;color:inherit;border:1px solid var(--acid-rule);font:20px var(--dsw-font-family);cursor:pointer}\n.acid-workspace-option{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:14px;width:100%;padding:18px 5px;align-items:center;background:transparent;color:inherit;border:0;border-bottom:1px solid var(--acid-rule);text-align:left;cursor:pointer}\n.acid-workspace-option>span:first-of-type{font:900 22px var(--acid-display);font-synthesis:none;color:var(--acid-accent-display)}.acid-workspace-option strong{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.acid-workspace-option[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover)}\n.acid-workspace-entry{display:grid;grid-template-columns:minmax(0,1fr) 34px;align-items:center;gap:6px;border-bottom:1px solid var(--acid-rule)}\n.acid-workspace-entry .acid-workspace-option{border-bottom:0}\n.acid-workspace-swatch{width:34px;height:34px;padding:0;background:var(--acid-ws-id);border:1px solid var(--acid-rule);opacity:.72;cursor:pointer;transition:opacity .12s ease,border-color .12s ease}\n.acid-workspace-swatch:hover{opacity:1;border-color:var(--acid-ws-id)}\n.acid-workspace-swatch[data-acid-ws-picked]{opacity:1;border-color:var(--acid-ws-id);box-shadow:0 0 0 1px var(--acid-ws-id)}\n.acid-workspace-color{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:end;padding:18px 0 2px}\n.acid-workspace-color .acid-color-field{min-width:0}\n.acid-workspace-color-reset{align-self:end;height:38px;padding:0 14px;background:transparent;color:inherit;border:1px solid var(--acid-rule);font:11px var(--dsw-font-family);cursor:pointer}\n.acid-workspace-color-reset:disabled{opacity:.45;cursor:default}\n.acid-route-curtain{position:fixed;z-index:40;display:grid;grid-template-rows:repeat(var(--bands),1fr);overflow:hidden;pointer-events:none}\n.acid-route-curtain[data-transition=page]{display:flex}\n.acid-curtain-band{position:relative;flex:1;height:100%;background:var(--dsw-alias-bg-layer-1);border-bottom:2px solid var(--dsw-alias-bg-base)}\n.acid-curtain-band:before{content:'';position:absolute;inset:0 auto 0 0;width:7px;background:var(--acid-accent-display)}.acid-curtain-band:nth-child(2):before{background:var(--acid-blue)}\n.acid-curtain-band:after{content:'';position:absolute;right:0;top:0;width:24%;height:3px;background:var(--acid-accent-display)}\n.acid-layered{isolation:isolate}.acid-layer-positioned{position:relative}.acid-fx{position:absolute;inset:0;z-index:1;overflow:hidden;pointer-events:none!important;color:var(--acid-fx-color);contain:layout paint}\n.acid-fx-slice{position:absolute;left:0;right:0;top:calc(var(--slice)*100%/6);height:calc(100%/6);opacity:0;transform:scaleX(.12);background:linear-gradient(to bottom,currentColor 0 2px,transparent 2px calc(100% - 2px),var(--acid-blue) calc(100% - 2px));pointer-events:none!important}\n.acid-fx-frame{position:absolute;inset:3px;border:1px solid currentColor;opacity:0;pointer-events:none!important}\n.acid-fx-registration{position:absolute;left:5px;right:5px;bottom:4px;height:3px;background:linear-gradient(to right,currentColor 0 17%,transparent 17% 23%,currentColor 23% 42%,transparent 42% 69%,var(--acid-blue) 69%);opacity:0;pointer-events:none!important}\n.acid-brand-home .acid-fx,.acid-sidebar-toggle .acid-fx{color:currentColor}.acid-menus button:hover{background:var(--dsw-alias-interactive-bg-hover)}\n.acid-intro{position:fixed;inset:0;z-index:2000;background:var(--acid-lime);color:var(--acid-accent-fore);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;pointer-events:none;animation:acid-intro-screen 1.15s cubic-bezier(.16,.8,.18,1) both}\n.acid-intro-name{font:900 clamp(40px,8vw,110px)/.9 var(--acid-display);font-synthesis:none;text-align:center;letter-spacing:-.035em}.acid-intro-name span{font:11px var(--acid-mono);letter-spacing:1.15em;display:block;margin-top:22px;padding-left:1.15em}\n.acid-intro-bar{width:180px;height:3px;background:currentColor;transform-origin:left;animation:acid-intro-line 1.05s cubic-bezier(.16,.8,.18,1) both}\n@keyframes acid-intro-screen{0%{clip-path:inset(100% 0 0)}20%,65%{clip-path:inset(0)}100%{clip-path:inset(0 0 100%)}}\n@keyframes acid-intro-line{0%,20%{transform:scaleX(0)}65%,100%{transform:scaleX(1)}}\n@keyframes acid-panel-in{from{clip-path:inset(0 0 100%);transform:translateY(12px)}to{clip-path:inset(0);transform:translateY(0)}}\n@keyframes acid-layer-in{from{opacity:0;transform:translateX(-16px);clip-path:inset(0 100% 0 0)}to{opacity:1;transform:translateX(0);clip-path:inset(0)}}\nhtml[data-industrial-motion=off] .acid-fx,html[data-industrial-motion=off] .acid-intro{display:none}\nhtml[data-industrial-motion=off] .acid-dialog,html[data-industrial-motion=off] .AnXs9G_panel,html[data-industrial-motion=off] .AnXs9G_options>*,html[data-industrial-motion=off] .V7pFBG_cardHead{animation:none!important}\n@media(min-width:1900px){html[data-industrial-acid]{--acid-header-height:145px}html[data-industrial-acid] .acid-masthead{grid-template-columns:minmax(350px,1fr) 230px minmax(350px,540px) 52px}.workspace-counter{font-size:85px}}\n@media(max-width:1190px){html[data-industrial-acid]{--acid-header-height:112px}html[data-industrial-acid] .acid-masthead{grid-template-columns:minmax(270px,1fr) 132px 295px 44px}html[data-industrial-acid] .acid-wordmark{padding:15px;gap:10px}.acid-brand-home{gap:12px}html[data-industrial-acid] .acid-wordmark .acid-brand-symbol{width:59px;height:59px}html[data-industrial-acid] .acid-context{padding:14px 17px;gap:13px}.workspace-counter{font-size:48px}.workspace-detail .acid-meta{font-size:8px}.workspace-name-slot .acid-context-title,.workspace-name-ghost{font-size:17px}.acid-workspace-arrow{font-size:22px}.acid-menus button{padding:8px;gap:4px;font-size:11px}.acid-sidebar-cut{height:68px}}\n@media(max-width:980px){html[data-industrial-acid] .acid-masthead{grid-template-columns:minmax(180px,1fr) 76px 276px 44px}.acid-menus{grid-template-columns:1fr;grid-template-rows:1fr 1fr}.acid-menus button{border-bottom:1px solid var(--acid-rule);font-size:10px}.acid-menus button:last-child{border-bottom:0}html[data-industrial-acid] .acid-masthead[data-native-controls=false]{grid-template-columns:minmax(220px,1fr) 276px 44px}.workspace-name-slot .acid-context-title,.workspace-name-ghost{font-size:16px}}\n@media(max-width:720px){html[data-industrial-acid]{--acid-header-height:102px}html[data-industrial-acid] .acid-masthead{grid-template-columns:minmax(0,1fr) 48px 154px 36px}.acid-menus button{justify-content:center;padding:5px 2px;font-size:10px}.acid-menus button>span:not(.acid-fx){display:none}html[data-industrial-acid] .acid-masthead[data-native-controls=false]{grid-template-columns:minmax(0,1fr) 154px 36px}html[data-industrial-acid] .acid-wordmark{padding:9px 8px;gap:6px}.acid-brand-home{gap:5px;flex-direction:column;align-items:stretch}html[data-industrial-acid] .acid-wordmark .acid-brand-symbol{width:35px;height:35px}.acid-sidebar-toggle{height:50px;width:25px;border:0;padding:3px}.acid-wordmark-svg>svg{max-height:37px}html[data-industrial-acid] .acid-context{flex-direction:column;align-items:flex-start;padding:8px 11px;border-top-width:3px}.workspace-counter{font-size:32px;position:absolute;right:10px;top:25px}.workspace-detail{gap:0;flex:1;width:100%;align-self:stretch}.workspace-detail .workspace-name-slot{position:absolute;left:11px;right:11px;bottom:10px;width:auto;height:14px}.workspace-detail .acid-meta{font-size:7px}.workspace-name-slot .acid-context-title,.workspace-name-ghost{font-size:11px}.acid-workspace-arrow{display:none}.workspace-switch-line{left:11px;right:11px;bottom:8px;height:2px}.acid-dialog{padding:18px}.acid-workspace-option{grid-template-columns:56px minmax(0,1fr) auto}.acid-palette-fields{grid-template-columns:1fr}html[data-industrial-acid] .AnXs9G_panel{grid-template-columns:150px minmax(0,1fr);grid-template-rows:58px minmax(0,1fr)}html[data-industrial-acid] .AnXs9G_navTitle{height:58px;width:calc(100% - 150px)}html[data-industrial-acid] .AnXs9G_header{min-height:58px}.acid-settings-title{font-size:21px}}\n@media(prefers-reduced-motion:reduce){.acid-intro,.acid-fx{display:none}.acid-dialog,html[data-industrial-acid] .AnXs9G_panel,html[data-industrial-acid] .AnXs9G_options>*,html[data-industrial-acid] .V7pFBG_cardHead{animation:none!important}}\n/* night: the ACTIVE WORKSPACE block takes the current workspace's identity colour */\nhtml[data-industrial-acid][data-industrial-mode=night] .acid-context[data-acid-identity]{--acid-context-bg:var(--acid-ws-context);--acid-context-fore:var(--acid-ws-context-fore);background:var(--acid-ws-context)!important;color:var(--acid-ws-context-fore)!important}\nhtml[data-industrial-acid][data-industrial-mode=night] .acid-context[data-acid-identity] :is(.workspace-glyph,.acid-meta,.acid-context-title,.acid-workspace-arrow){color:var(--acid-ws-context-fore)!important}\n\n/* v3c: keep ACTIVE WORKSPACE clear of Windows caption buttons */\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead{padding-right:0}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-context{min-width:0;overflow:visible}\nhtml[data-industrial-acid][data-windows-titlebar] .workspace-name-slot .acid-context-title,html[data-industrial-acid][data-windows-titlebar] .workspace-name-ghost{max-width:100%;overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:anywhere}\nhtml[data-industrial-acid] .acid-wordmark,.acid-context{min-width:0}\nhtml[data-industrial-acid] .acid-wordmark{overflow:visible}\n\n/* v3c: 2-col masthead (no native menus) — keep brand/context adjacent without paint overflow */\nhtml[data-industrial-acid] .acid-masthead[data-native-controls=false]{grid-template-columns:minmax(0,0.9fr) minmax(360px,1.1fr) 48px}\nhtml[data-industrial-acid] .acid-wordmark{min-width:0;max-width:100%;overflow:visible}html[data-industrial-acid] .acid-brand-home,html[data-industrial-acid] .acid-wordmark-svg{min-width:0;max-width:100%;overflow:hidden}\nhtml[data-industrial-acid] .acid-wordmark-svg>svg{display:block;width:auto;max-width:100%;max-height:100%}\nhtml[data-industrial-acid] .acid-context{min-width:0;overflow:visible}\nhtml[data-industrial-acid] .workspace-detail{min-width:0;overflow:visible}\nhtml[data-industrial-acid] .workspace-name-slot{min-width:0;max-width:100%}\nhtml[data-industrial-acid] .workspace-name-slot .acid-context-title{display:block;overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:anywhere;word-break:break-word}\n/* v3c-context-balance */\nhtml[data-industrial-acid] .acid-context{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;padding-right:16px;box-sizing:border-box}\nhtml[data-industrial-acid] .workspace-counter{flex:none}\nhtml[data-industrial-acid] .workspace-detail{min-width:0}\nhtml[data-industrial-acid] .acid-workspace-arrow{flex:none}\n/* v3c-title-wrap: show full workspace name, no ellipsis */\nhtml[data-industrial-acid] .workspace-name-slot{overflow:visible;min-height:1.25em;height:auto!important}\nhtml[data-industrial-acid] .workspace-detail{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0;overflow:visible}\nhtml[data-industrial-acid] .acid-context-title,#workspace-name,.workspace-name-slot .acid-context-title,.workspace-name-ghost{line-height:1.25;overflow:visible!important;text-overflow:clip!important;white-space:normal!important;overflow-wrap:anywhere;word-break:break-word;max-width:none}\n/* give ACTIVE WORKSPACE more room vs brand */\nhtml[data-industrial-acid] .acid-masthead[data-native-controls=false]{grid-template-columns:minmax(0,0.75fr) minmax(420px,1.25fr) 48px}\n/* v3e: cap the wordmark by the masthead height, not by the viewport width. The v3c rule set\n   max-height:100% against an auto-height parent, so the SVG scaled with the column and its grid\n   item painted the masthead backgrounds over the page once the window passed ~2100px. */\nhtml[data-industrial-acid] .acid-masthead{grid-template-rows:minmax(0,1fr)}\nhtml[data-industrial-acid] .acid-wordmark-svg>svg{display:block;width:auto;max-width:min(100%,600px);max-height:88px}\n@media(min-width:1900px){html[data-industrial-acid] .acid-wordmark-svg>svg{max-height:103px}}\n@media(max-width:1190px){html[data-industrial-acid] .acid-wordmark-svg>svg{max-height:82px}}\n@media(max-width:720px){html[data-industrial-acid] .acid-wordmark-svg>svg{max-height:37px}}\n\nhtml[data-industrial-acid] .acid-masthead[data-acid-masthead-actions]{grid-template-columns:minmax(0,.54fr) clamp(118px,11vw,140px) minmax(0,1fr);padding-right:0}\nhtml[data-industrial-acid] .acid-masthead[data-acid-masthead-actions][data-acid-caption]{grid-template-columns:minmax(0,.54fr) clamp(118px,11vw,140px) minmax(0,1fr) 48px}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-masthead-actions][data-native-controls=false]{padding-right:max(0px,calc(100% - env(titlebar-area-x,0px) - env(titlebar-area-width,100%)))}\nhtml[data-industrial-acid] .acid-masthead[data-acid-masthead-actions] .acid-menus button{justify-content:center;gap:4px;padding:6px;font-size:11px;white-space:nowrap}\nhtml[data-industrial-acid] .acid-masthead[data-acid-masthead-actions] .acid-menus{grid-template-columns:1fr 1fr;grid-template-rows:1fr}\n@media(min-width:1191px) and (max-width:1899px){html[data-acid-sidebar=next]{--acid-header-height:124px}}\n@media(max-width:620px){\n  html[data-industrial-acid] .acid-masthead[data-acid-masthead-actions]{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}\n  html[data-industrial-acid] .acid-masthead[data-acid-masthead-actions][data-acid-caption]{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 36px}\n  html[data-industrial-acid] .acid-masthead[data-acid-masthead-actions] .acid-menus{display:none}\n}\nhtml[data-industrial-acid] [data-phase=hero] [class$=_headerBlank]{min-height:44px;border-bottom:1px solid var(--acid-rule)}\nhtml[data-industrial-acid] [data-phase=hero] [class$=_composerHero]{--dsh-composer-card-max-width:calc(var(--dsh-chat-user-width,872px) + 32px)}\nhtml[data-industrial-acid] [data-phase=hero] .WOwLGG_root{padding-inline:var(--dsh-composer-side-clearance,16px)}\nhtml[data-industrial-acid] [data-phase=hero] .WOwLGG_stack{max-width:100%}\nhtml[data-industrial-acid] [data-phase=hero] .WOwLGG_headline{justify-content:flex-start;gap:14px}\nhtml[data-industrial-acid] [data-phase=hero] .WOwLGG_headline [class$=_titleGroup]{justify-content:flex-start}\nhtml[data-industrial-acid] [data-phase=hero] [data-composer-card=true]{min-height:156px}\nhtml[data-industrial-acid] [data-phase=hero] [data-composer-card=true] .GRgSLq_input{min-height:76px}\n/* HUD masthead (v4): one colour slab (wordmark + workspace) that follows the current or previewed\n   workspace, a quiet HUD (counts + an ops wall of the other workspaces' states), two HUD keys and the\n   caption column. Older masthead rules stay in place underneath; this block overrides them. */\nhtml[data-industrial-acid][data-acid-masthead=hud]{--acid-header-height:96px!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud]{--hud-slab:var(--acid-ws-context,var(--acid-lime));--hud-ink:var(--acid-ws-context-fore,var(--acid-accent-fore));--hud-ground:#0E0F0F;--hud-raised:#1A1C1C;--hud-line:#3A3D3D;--hud-text:#ECECE8;--hud-muted:#9A9E9C;grid-template-columns:236px 456px minmax(0,1fr) 136px!important;grid-template-areas:\"brand ctx hud keys\";grid-template-rows:minmax(0,1fr)!important;padding-right:0!important;background:var(--hud-ground);border-bottom:2px solid var(--hud-slab)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud][data-acid-caption]{grid-template-columns:236px 456px minmax(0,1fr) 136px 40px!important;grid-template-areas:\"brand ctx hud keys win\"}\n.acid-masthead[data-acid-hud]>.acid-wordmark{grid-area:brand}.acid-masthead[data-acid-hud]>.acid-context{grid-area:ctx}.acid-masthead[data-acid-hud]>.acid-hud{grid-area:hud}.acid-masthead[data-acid-hud]>.acid-menus{grid-area:keys}.acid-masthead[data-acid-hud]>.acid-window-controls{grid-area:win}\n/* the slab: wordmark and workspace share one colour */\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-wordmark{position:relative;padding:0 16px 0 20px!important;gap:0!important;background:var(--hud-slab)!important;color:var(--hud-ink)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-wordmark:after{content:''!important;display:block!important;position:absolute;left:auto;right:0;top:16px;bottom:16px;width:1px;height:auto;background:currentColor!important;opacity:.35}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-brand-home{display:flex;align-items:center;gap:10px;width:100%;height:100%;color:inherit}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-wordmark .acid-brand-symbol{width:38px!important;height:38px!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-wordmark-svg{flex:1;min-width:0}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-wordmark-svg>svg{width:100%!important;max-height:52px!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-context{position:relative;display:flex!important;align-items:stretch!important;gap:12px!important;padding:0 14px!important;border:0!important;background:var(--hud-slab)!important;color:var(--hud-ink)!important;overflow:hidden!important;text-align:left}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-context :is(.workspace-glyph,.acid-meta,.acid-context-title,.acid-context-path){color:var(--hud-ink)!important}\n/* the number bleeds off the bottom edge, poster style */\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] :is(.workspace-counter,.acid-context-number){font-size:104px!important;line-height:1!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .workspace-counter{display:flex;align-self:flex-end;inline-size:2.18em;block-size:1em;margin-bottom:-.3em;color:var(--hud-ink)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .workspace-detail{flex:1;min-width:0;justify-content:center!important;gap:6px!important;padding:10px 0}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .workspace-detail .acid-meta{font:700 9px/1 var(--acid-mono)!important;letter-spacing:.08em}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] #workspace-name{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important;white-space:normal!important;font:700 16px/1.08 var(--acid-mono)!important;text-transform:uppercase;word-break:break-word}\n.acid-context-path{display:block;min-width:0;font:500 9px/1.2 var(--acid-mono);letter-spacing:.02em;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-workspace-arrow{display:none!important}\n.acid-context-mark{position:relative;flex:none;align-self:center;width:68px;height:80px}\n.acid-context-mark>.acid-ws-mark-host{display:block;width:34px;height:40px;transform:scale(2);transform-origin:0 0;--mk-fg:var(--hud-ink);--mk-bg:var(--hud-slab)}\n.acid-context-reg{position:absolute;left:-6px;top:-6px;width:80px;height:92px;pointer-events:none}\n/* the HUD: counts on top, the ops wall below */\n.acid-hud{position:relative;display:grid;grid-template-rows:minmax(0,1fr) minmax(0,1fr);min-width:0;background:var(--hud-ground);color:var(--hud-text)}\n.acid-hud-fields{display:flex;align-items:center;min-width:0;overflow:hidden}\n.acid-hud-field{display:flex;flex-direction:column;gap:6px;min-width:0;padding:0 12px;border-left:1px solid var(--hud-line)}\n.acid-hud-field>span{font:500 9px/1 var(--acid-mono);letter-spacing:.08em;color:var(--hud-muted);white-space:nowrap}\n.acid-hud-field>b{font:700 13px/1 var(--acid-mono);letter-spacing:.04em;white-space:nowrap}\n.acid-hud-ops{display:flex;align-items:center;gap:14px;min-width:0;padding:0 12px;border-top:1px solid var(--hud-line);border-left:1px solid var(--hud-line);overflow:hidden}\n.acid-hud-label,.acid-hud-quiet,.acid-hud-more{flex:none;font:700 9px/1 var(--acid-mono);letter-spacing:.08em;color:var(--hud-muted)}\n.acid-hud-quiet{font-weight:500}\n.acid-hud-op{display:flex;align-items:center;gap:6px;flex:none;padding:0;border:0;background:none;color:var(--hud-text);cursor:pointer;-webkit-app-region:no-drag}\n.acid-hud-op-mark{display:block;flex:none;width:26px;height:30px;padding:3px 4px;box-sizing:border-box;overflow:hidden;background:var(--acid-ws-id);color:#0B0C0D;--mk-fg:#0B0C0D;--mk-bg:var(--acid-ws-id)}\n.acid-hud-op-mark>.acid-ws-mark{transform:scale(.53);transform-origin:0 0}\n.acid-hud-op[data-state=done] .acid-hud-op-mark{background:var(--acid-next-idle,#3A3D40);color:var(--acid-next-idle-ink,#B4B8B1);--mk-fg:var(--acid-next-idle-ink,#B4B8B1);--mk-bg:var(--acid-next-idle,#3A3D40)}\n.acid-hud-op-text{display:flex;flex-direction:column;gap:3px;text-align:left}\n.acid-hud-op-text>b{font:700 11px/1 var(--acid-mono)}\n.acid-hud-op-text>span{font:500 8px/1 var(--acid-mono);letter-spacing:.08em;color:var(--hud-muted);white-space:nowrap}\n.acid-hud-op[data-state=attention] .acid-hud-op-text>span{color:var(--acid-ws-id)}\n.acid-hud-op:hover .acid-hud-op-text>b{text-decoration:underline}\n.acid-hud-op:focus-visible{outline:2px solid var(--hud-text);outline-offset:2px}\n/* the two keys */\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus{display:grid!important;grid-template-columns:1fr 1fr!important;grid-template-rows:1fr!important;background:var(--hud-ground)!important;color:var(--hud-text)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus button{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:center!important;gap:8px!important;padding:0!important;border:0!important;border-left:1px solid var(--hud-line)!important;background:transparent;color:var(--hud-text)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus button:hover{background:var(--hud-raised)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus button:focus-visible{outline:2px solid var(--hud-text);outline-offset:-4px}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus .acid-hud-serial{position:absolute;left:7px;top:7px;font:500 8px/1 var(--acid-mono)!important;color:var(--hud-muted)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus .acid-hud-icon{display:block;color:var(--hud-text)!important;line-height:0}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-menus .acid-hud-key{font:400 11px/1 var(--dsw-font-family)!important;color:var(--hud-text)!important;white-space:nowrap}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-window-controls{background:#0B0C0D!important;border-left:1px solid var(--hud-line)!important}\nhtml[data-industrial-acid] .acid-masthead[data-acid-hud] .acid-window-controls button{border-bottom-color:var(--hud-line)!important;color:var(--hud-text)!important;font-size:15px!important}\n@media(max-width:1190px){\n  html[data-industrial-acid] .acid-masthead[data-acid-hud]{grid-template-columns:196px 396px minmax(0,1fr) 120px!important}\n  html[data-industrial-acid] .acid-masthead[data-acid-hud][data-acid-caption]{grid-template-columns:196px 396px minmax(0,1fr) 120px 40px!important}\n  html[data-industrial-acid] .acid-masthead[data-acid-hud] :is(.workspace-counter,.acid-context-number){font-size:88px!important}\n  .acid-hud-field:nth-child(n+4){display:none}\n}\n@media(max-width:980px){\n  html[data-industrial-acid] .acid-masthead[data-acid-hud]{grid-template-columns:176px minmax(0,1fr) 112px!important;grid-template-areas:\"brand ctx keys\"}\n  html[data-industrial-acid] .acid-masthead[data-acid-hud][data-acid-caption]{grid-template-columns:176px minmax(0,1fr) 112px 40px!important;grid-template-areas:\"brand ctx keys win\"}\n  .acid-masthead[data-acid-hud] .acid-hud{display:none}\n}\n@media(max-width:720px){\n  html[data-industrial-acid][data-acid-masthead=hud]{--acid-header-height:84px!important}\n  html[data-industrial-acid] .acid-masthead[data-acid-hud]{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)!important;grid-template-areas:\"brand ctx\"}\n  html[data-industrial-acid] .acid-masthead[data-acid-hud][data-acid-caption]{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr) 36px!important;grid-template-areas:\"brand ctx win\"}\n  .acid-masthead[data-acid-hud] :is(.acid-menus,.acid-context-mark){display:none!important}\n  html[data-industrial-acid] .acid-masthead[data-acid-hud] :is(.workspace-counter,.acid-context-number){font-size:64px!important}\n}\n/* Windows without the caption adapter: Harness keeps its own minimize / maximize / close in the\n   top-right Window Controls Overlay. The HUD treats that strip as a workspace-coloured tab: the keys\n   column widens to the overlay with its two keys underneath, the HUD's upper band shrinks to the\n   overlay height so one rule runs under the HUD fields and the tab, and the native buttons take the\n   slab colour through the probe Harness samples for its caption (the masthead re-syncs it on every\n   workspace change). Nothing patches app.asar, so a Harness update cannot undo it; the fallbacks\n   (3×46 px, 40 px) apply where the overlay geometry is unknown. */\nhtml[data-industrial-acid][data-windows-titlebar]{--acid-cap-w:max(0px,calc(100vw - env(titlebar-area-x,0px) - env(titlebar-area-width,calc(100vw - 138px))));--acid-cap-h:env(titlebar-area-height,40px)}\nhtml[data-industrial-acid][data-windows-titlebar] body>span[style*=\"--dsw-specific-sidebar-fill\"]{--dsw-specific-sidebar-fill:var(--acid-ws-context,var(--acid-lime));--dsw-alias-label-primary:var(--acid-ws-context-fore,var(--acid-accent-fore))}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false]{grid-template-columns:236px 456px minmax(0,1fr) max(136px,var(--acid-cap-w))!important}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false] .acid-hud{grid-template-rows:var(--acid-cap-h) minmax(0,1fr)!important;box-shadow:inset -1px 0 var(--hud-line)}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false] .acid-menus{padding-top:var(--acid-cap-h)!important}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false] .acid-menus button{gap:4px!important}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false] .acid-menus button:first-child{border-left:0!important}\nhtml[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false] .acid-menus .acid-hud-serial{display:none}\n@media(max-width:1190px){html[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false]{grid-template-columns:196px 396px minmax(0,1fr) max(120px,var(--acid-cap-w))!important}}\n@media(max-width:980px){html[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false]{grid-template-columns:176px minmax(0,1fr) max(112px,var(--acid-cap-w))!important}html[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false] .acid-menus button:first-child{border-left:1px solid var(--hud-line)!important}}\n@media(max-width:720px){html[data-industrial-acid][data-windows-titlebar] .acid-masthead[data-acid-hud][data-native-controls=false]{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr) var(--acid-cap-w)!important;grid-template-areas:\"brand ctx .\"}}\n\n/* Own the model slot only; editor, send policy and permissions remain native. */\n.acid-model-controls{display:flex;align-items:center;gap:6px;min-width:0;max-width:100%}\n.acid-model-trigger,.acid-effort-trigger{position:relative;display:flex;align-items:center;gap:6px;min-width:0;height:32px;padding:0 8px;border:1px solid var(--acid-rule);border-radius:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);font-family:inherit;font-size:13px;line-height:1.4;cursor:pointer}\n.acid-model-trigger:hover:not(:disabled),.acid-effort-trigger:hover:not(:disabled){border-color:var(--acid-accent-display);background:var(--dsw-alias-bg-layer-3)}\n.acid-model-trigger:focus-visible,.acid-effort-trigger:focus-visible,.acid-model-popover button:focus-visible,.acid-model-popover input:focus-visible{outline:2px solid var(--acid-blue);outline-offset:2px}\n.acid-model-trigger:disabled,.acid-effort-trigger:disabled{opacity:.5;cursor:default}\n.acid-model-trigger{flex:1 1 auto;max-width:min(280px,42cqw)}\n.acid-model-trigger svg,.acid-effort-trigger svg{flex:none}\n.acid-model-name{display:var(--dsh-composer-model-text-display,block);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}\n.acid-effort-trigger{flex:none;isolation:isolate;white-space:nowrap}\n.acid-effort-trigger>svg,.acid-effort-trigger>span:not(.acid-fx){position:relative;z-index:1}\n.acid-effort-trigger[data-max]{color:var(--acid-accent-display);border-color:var(--acid-accent-display)}\n.acid-effort-trigger[data-max]:before{content:'';pointer-events:none;position:absolute;inset:2px;border-top:1px solid var(--acid-lime);border-bottom:1px solid var(--acid-lime);opacity:.5;clip-path:polygon(0 0,28% 0,28% 100%,0 100%,0 0,72% 0,100% 0,100% 100%,72% 100%,72% 0);animation:acid-reason-split 2.6s steps(1,end) infinite}\n.acid-reason-bars{display:flex;align-items:flex-end;gap:2px;height:16px;flex:none}\n.acid-reason-bars i{display:block;width:3px;background:currentColor;height:6px}.acid-reason-bars i:nth-child(2){height:11px}.acid-reason-bars i:nth-child(3){height:16px}\n.acid-model-popover{position:fixed;z-index:1100;box-sizing:border-box;width:min(520px,calc(100vw - 24px));overflow-y:auto;overscroll-behavior:contain;padding:20px;border:1px solid var(--acid-accent-display);border-radius:0;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:5px 5px 0 color-mix(in srgb,var(--acid-ink) 35%,transparent);font-family:inherit;scrollbar-width:thin}\n.acid-model-popover *{box-sizing:border-box}\n.acid-model-popover-head{position:relative;padding-right:32px;margin-bottom:14px}\n.acid-model-popover-head>span{color:var(--acid-accent-display);font:12px/1.4 var(--acid-mono)}\n.acid-model-popover-head h2{font-family:inherit;font-size:23px;font-weight:600;line-height:1.4;margin:6px 0 0}\n.acid-model-close{position:absolute;right:-6px;top:0;min-width:28px;height:28px;border:0;background:transparent;color:inherit;font-size:22px;cursor:pointer}\n.acid-model-section{display:flex;align-items:center;gap:12px;margin:12px 0 8px;font-size:14px;font-weight:600}\n.acid-model-section>span{color:var(--acid-accent-display);font:14px/1.4 var(--acid-mono)}\n.acid-model-section output{font-weight:500;margin-left:auto;color:var(--acid-accent-display);overflow-wrap:anywhere}\n.acid-model-search{display:block;width:100%;height:38px;padding:8px 10px;border:1px solid var(--acid-rule);border-radius:0;background:var(--dsw-alias-bg-layer-2);color:inherit;font-family:inherit;font-size:13px;line-height:1.4}\n.acid-model-search::placeholder{color:var(--dsw-alias-label-secondary)}\n.acid-model-list{display:flex;flex-direction:column;gap:5px;margin-top:10px;max-height:var(--acid-model-list-height,176px);overflow-y:auto;overscroll-behavior:contain}\n.acid-model-list>p{font-size:13px;color:var(--dsw-alias-label-secondary);margin:8px}\n.acid-model-option{display:flex;gap:10px;align-items:center;justify-content:space-between;width:100%;min-height:58px;flex:none;text-align:left;padding:9px 12px;border:1px solid var(--acid-rule);border-left:4px solid transparent;border-radius:0;background:var(--dsw-alias-bg-layer-1);color:inherit;cursor:pointer}\n.acid-model-option[aria-selected=true]{border-left-color:var(--acid-accent-display)}\n.acid-model-check{color:var(--acid-accent-display);font-size:20px}\n.acid-model-option:hover:not(:disabled){background:var(--dsw-alias-bg-layer-3)}\n.acid-model-option-copy{min-width:0}.acid-model-option strong{font-size:14px;font-weight:600;overflow-wrap:anywhere}\n.acid-model-option small{display:block;font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:2px;overflow-wrap:anywhere}\n.acid-model-option:disabled{cursor:default;opacity:.55}\n.acid-reason-slider{position:relative;height:152px;isolation:isolate;background:var(--dsw-alias-bg-layer-2);margin:6px 0;overflow:hidden}\n.acid-reason-energy{pointer-events:none;position:absolute;inset:0;width:100%;height:100%;z-index:0}\n.acid-reason-rail{position:absolute;left:26px;right:26px;top:54px;height:44px;z-index:2}\n.acid-reason-track{position:absolute;left:16px;right:16px;top:20px;height:4px;background:var(--acid-rule);pointer-events:none}\n.acid-reason-track:before{position:absolute;inset:0;width:var(--reason-fill);content:'';background:var(--acid-accent-display);transition:width .15s ease-out}\n.acid-reason-flow{position:absolute;left:16px;right:16px;top:14px;height:17px;opacity:0;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 22px,var(--acid-lime) 22px 34px,transparent 34px 50px);clip-path:polygon(0 35%,100% 35%,100% 47%,0 47%,0 65%,100% 65%,100% 77%,0 77%)}\n.acid-reason-rail input[type=range]{position:relative;width:100%;height:44px;display:block;margin:0;appearance:none;-webkit-appearance:none;background:transparent;cursor:ew-resize;z-index:3}\n.acid-reason-rail input[type=range]::-webkit-slider-runnable-track{height:4px;background:transparent}\n.acid-reason-rail input[type=range]::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:32px;height:32px;margin-top:-14px;border:6px solid var(--acid-accent-display);border-radius:0;background:var(--dsw-alias-bg-layer-2)}\n.acid-reason-rail input[type=range]::-moz-range-track{height:4px;background:transparent}\n.acid-reason-rail input[type=range]::-moz-range-thumb{width:20px;height:20px;border:6px solid var(--acid-accent-display);border-radius:0;background:var(--dsw-alias-bg-layer-2)}\n.acid-reason-rail input:disabled{cursor:default;opacity:.5}\n.acid-reason-levels{position:absolute;left:26px;right:26px;top:112px;display:flex;justify-content:space-between;gap:6px;max-width:100%;font-family:inherit;font-size:12px;line-height:1.4;color:var(--dsw-alias-label-secondary)}\n.acid-reason-levels>span{min-width:0;overflow-wrap:anywhere}.acid-reason-levels>span[data-current]{color:var(--acid-accent-display);font-weight:600}\n.acid-reason-slices{position:absolute;inset:14px;opacity:0;pointer-events:none}\n.acid-reason-slices:before,.acid-reason-slices:after{content:'';position:absolute;right:6px;top:8px;width:90px;height:126px;border:1px solid var(--acid-lime);clip-path:polygon(0 0,100% 0,100% 25%,94% 25%,94% 5%,0 5%,0 48%,100% 48%,100% 52%,0 52%,0 95%,94% 95%,94% 75%,100% 75%,100% 100%,0 100%)}\n.acid-reason-slices:after{right:12px;border-color:var(--acid-blue);opacity:.65}\n.acid-reason-ghost{position:absolute;right:1px;top:7px;width:30px;height:30px;border:1px solid var(--acid-lime);pointer-events:none;opacity:0}\n.acid-reason-slider[data-max] .acid-reason-flow{opacity:.8;animation:acid-reason-flow .65s linear infinite}\n.acid-reason-slider[data-max] .acid-reason-slices{opacity:1}\n.acid-reason-slider[data-max] .acid-reason-slices:before{animation:acid-reason-split 2.4s steps(1,end) infinite}\n.acid-reason-slider[data-max] .acid-reason-slices:after{animation:acid-reason-split 2.8s steps(1,end) infinite reverse}\n.acid-reason-slider[data-max] .acid-reason-ghost{animation:acid-reason-ghost 1.1s ease-out infinite}\n.acid-reason-slider[data-max] input[type=range]::-webkit-slider-thumb{background:var(--acid-lime);box-shadow:inset 0 0 0 7px var(--acid-ink),0 0 18px color-mix(in srgb,var(--acid-lime) 35%,transparent)}\n.acid-reason-slider[data-impact] .acid-reason-slices{animation:acid-reason-impact .75s ease-out}\n.acid-model-error{font-size:12px;color:var(--dsw-alias-state-error-primary);padding:10px 0;overflow-wrap:anywhere}\n.acid-model-error button{margin-left:8px;color:inherit;border:1px solid currentColor;background:transparent;padding:4px 8px;cursor:pointer}\n.acid-model-notice,.acid-model-note{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);margin:10px 0 0}\n.acid-model-note{border-top:1px solid var(--acid-rule);padding-top:8px}\n@keyframes acid-reason-flow{to{background-position:50px 0}}\n@keyframes acid-reason-split{0%,22%,32%,74%,84%,100%{transform:none}24%,28%{transform:translate(-3px,2px)}76%,80%{transform:translate(3px,-1px)}}\n@keyframes acid-reason-ghost{0%{transform:none;opacity:.6}75%,100%{transform:translate(-27px,-5px);opacity:0}}\n@keyframes acid-reason-impact{0%{transform:translate(-8px,2px)}14%{transform:translate(5px,-2px)}30%{transform:translate(-3px,1px)}60%,100%{transform:none}}\nhtml[data-industrial-motion=quiet] .acid-reason-ghost,html[data-industrial-motion=quiet] .acid-reason-slices:before,html[data-industrial-motion=quiet] .acid-reason-slices:after,html[data-industrial-motion=quiet] .acid-effort-trigger:before{animation:none!important}\nhtml[data-industrial-motion=quiet] .acid-reason-flow{animation-duration:1.5s!important;opacity:.45!important}\nhtml[data-industrial-motion=off] .acid-reason-energy{display:none}\nhtml[data-industrial-motion=off] .acid-reason-slider *,html[data-industrial-motion=off] .acid-reason-slider *:before,html[data-industrial-motion=off] .acid-reason-slider *:after,html[data-industrial-motion=off] .acid-effort-trigger:before{animation:none!important;transition:none!important}\nhtml[data-industrial-motion=off] .acid-reason-ghost{display:none}\n@media(max-width:600px){.acid-model-controls{gap:4px}.acid-model-trigger,.acid-effort-trigger{padding:0 6px;gap:4px}.acid-model-popover{padding:16px}.acid-model-popover-head h2{font-size:20px}}\n@media(pointer:coarse){.acid-model-trigger,.acid-effort-trigger,.acid-model-close{min-height:44px}.acid-model-search{font-size:16px}.acid-model-option{min-height:58px}}\n@media(prefers-reduced-motion:reduce){.acid-reason-energy,.acid-reason-ghost{display:none}.acid-reason-slider *,.acid-reason-slider *:before,.acid-reason-slider *:after,.acid-effort-trigger:before{animation:none!important;transition:none!important}}\n\n/* Approved H/I/J share one canvas. Keep a native input for focus, pointer and keyboard. */\n.acid-reason-slider.berserk-surface{height:134px;background:var(--dsw-alias-bg-layer-2)}\n.acid-max-canvas-owner,.acid-max-canvas-owner>.berserk-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;display:block}\n.acid-reason-slider.berserk-surface .acid-reason-rail{left:22px;right:34px;top:36px;height:50px}\n.acid-reason-slider.berserk-surface input[type=range]{height:50px}\n.acid-reason-slider.berserk-surface input[type=range]::-webkit-slider-thumb{width:18px;height:34px;margin-top:-15px;border:0;background:transparent;box-shadow:none}\n.acid-reason-slider.berserk-surface input[type=range]::-moz-range-thumb{width:18px;height:34px;border:0;background:transparent;box-shadow:none}\n.acid-reason-slider.berserk-surface .acid-reason-levels{top:101px;left:23px;right:35px}\n.acid-reason-slider.berserk-surface .acid-reason-track,.acid-reason-slider.berserk-surface .acid-reason-flow,.acid-reason-slider.berserk-surface .acid-reason-ghost,.acid-reason-slider.berserk-surface .acid-reason-slices{display:none}\n.acid-effort-trigger[data-max]:before{content:none}\n.acid-max-value{white-space:nowrap;position:relative;font-family:var(--acid-mono)}\n/* v3c-model-bar: center model/intensity/send on composer bottom row */\nhtml[data-industrial-acid] .acid-model-controls{display:flex!important;align-items:center!important;gap:8px;padding-right:10px;min-height:36px;box-sizing:border-box}\nhtml[data-industrial-acid] .acid-model-controls .acid-model-trigger,html[data-industrial-acid] .acid-model-controls .acid-effort-trigger{display:inline-flex;align-items:center;height:32px}\nhtml[data-industrial-acid] [data-slot=\"conversation.input.right\"]{display:flex!important;align-items:center!important;padding-right:8px;gap:8px}\n\n/* v3c-model-bar-host: align with new composer trailing cluster */\nhtml[data-industrial-acid] .GRgSLq_standardControls,html[data-industrial-acid] .GRgSLq_trailing{display:flex!important;align-items:center!important;gap:8px;padding-right:12px;min-height:36px;box-sizing:border-box}\nhtml[data-industrial-acid] .GRgSLq_standardControls .acid-model-controls,html[data-industrial-acid] .GRgSLq_trailing .acid-model-controls{margin:0;padding-right:0}\nhtml[data-industrial-acid] .GRgSLq_primary,html[data-industrial-acid] .GRgSLq_trailing>button,html[data-industrial-acid] .GRgSLq_standardControls>button{align-self:center}\n\n/* 3.4 · reasoning effort as rampancy. A dot LED number, a state word, a strip of poster modules and\n   one snapping segment per level, over the native range (focus, pointer, keyboard). One accent;\n   black, white and grey carry the tension. Above Off the panel keeps breaking: every 55 ms frame\n   createReasonCore rewrites data-gl-* attributes and custom properties, removed when the popover closes.\n   Only the rampant hazard stripe moves on its own, and it stops with motion off or reduced motion. */\n.acid-rc-owner{display:none}\n.acid-core{position:relative;margin:6px 0 0;isolation:isolate;--core-acc:var(--acid-accent-display);--core-paper:#ECECE8;--core-ink:#0B0C0D;--core-grey:#5A5E5E;--core-dim:#3A3D3D;--core-fx:var(--acid-fx-light,#ECECE8);--core-fx-on:var(--acid-fx-dark,#0B0C0D)}\n.acid-core-stripe{display:block;height:3px;margin:0 0 12px;background:var(--core-acc)}\n.acid-core[data-tier=\"0\"] .acid-core-stripe{background:var(--core-dim)}\n.acid-core[data-tier=\"3\"] .acid-core-stripe{height:8px;background:repeating-linear-gradient(135deg,var(--core-acc) 0 10px,var(--core-ink) 10px 20px);animation:acid-core-march .6s linear infinite}\n@keyframes acid-core-march{to{background-position:28.28px 0}}\n/* Breaks: a row slides sideways and shows its edge; text is scrambled over the real label. */\n[data-gl-row]{translate:var(--gx,0) 0}\n[data-gl-row][data-gl-hit]{position:relative;z-index:2;background:var(--dsw-alias-bg-overlay);box-shadow:0 0 0 1px #5A5E5E}\n.acid-model-popover[data-acid-rampant] [data-gl-row][data-gl-hit]{box-shadow:0 0 0 1px var(--acid-accent-display)}\n[data-gl-text]{position:relative}\n[data-gl-text][data-scr]>.acid-gl-t{visibility:hidden}\n[data-gl-text][data-scr]:after{content:attr(data-scr);position:absolute;left:0;top:0;white-space:nowrap}\n[data-gl-text][data-gl-inv]{background:var(--acid-fx-light,#ECECE8);color:var(--acid-fx-dark,#0B0C0D)!important}\n.acid-model-popover{translate:var(--jx,0) var(--jy,0)}\n.acid-model-popover[data-panel=core][data-acid-rampant]{border-color:var(--acid-fx-light,#ECECE8);box-shadow:0 0 0 1px var(--acid-fx-light,#ECECE8),5px 5px 0 color-mix(in srgb,var(--acid-ink) 35%,transparent)}\n/* Number and word: three stacked copies, two hidden until a break cuts them into slices. */\n.acid-core-hud{display:flex;align-items:center;gap:18px;min-width:0}\n.acid-core-led,.acid-core-word{display:grid;justify-items:start}\n.acid-core-led>b,.acid-core-word>b{grid-area:1/1}\n.acid-core-led>b:nth-child(n+2),.acid-core-word>b:nth-child(n+2){visibility:hidden}\n[data-gl-cut]>b{visibility:visible!important}\n[data-gl-cut]>b:nth-child(1){clip-path:inset(0 0 calc(100% - var(--ca)) 0)}\n[data-gl-cut]>b:nth-child(2){clip-path:inset(var(--ca) 0 calc(100% - var(--cb)) 0);translate:var(--d2,0) 0}\n[data-gl-cut]>b:nth-child(3){clip-path:inset(var(--cb) 0 0 0);translate:var(--d3,0) 0}\n.acid-core-led{flex:none;scale:var(--lsx,1) 1;transform-origin:0 50%}\n.acid-core-led>b{font:900 92px/.86 var(--acid-display);font-synthesis:none;letter-spacing:-.02em;color:var(--core-acc);-webkit-mask:radial-gradient(circle at 3px 3px,#000 2.3px,transparent 2.9px) 0 0/6px 6px;mask:radial-gradient(circle at 3px 3px,#000 2.3px,transparent 2.9px) 0 0/6px 6px}\n.acid-core[data-tier=\"0\"] .acid-core-led>b{color:var(--core-dim)}\n.acid-core[data-tier=\"2\"] .acid-core-led>b{filter:drop-shadow(3px 0 var(--core-grey))}\n.acid-core[data-tier=\"3\"] .acid-core-led>b{filter:drop-shadow(5px 0 var(--core-fx))}\n.acid-core-state{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}\n.acid-core-caption{font:700 10px/1 var(--acid-mono);letter-spacing:.2em;color:var(--dsw-alias-label-tertiary)}\n.acid-core-word>b{font:900 26px/1 var(--acid-display);font-synthesis:none;letter-spacing:.04em;white-space:nowrap;color:var(--dsw-alias-label-primary)}\n.acid-core[data-tier=\"0\"] .acid-core-word>b{color:var(--dsw-alias-label-tertiary)}\n.acid-core[data-tier=\"2\"] .acid-core-word>b{text-shadow:3px 0 var(--core-grey)}\n.acid-core[data-tier=\"3\"] .acid-core-word>b{padding:4px 8px;background:var(--core-fx);color:var(--core-fx-on)}\n.acid-core-temp{display:flex;align-items:center;gap:8px}\n.acid-core-temp>i{display:block;width:120px;height:4px;background:var(--acid-rule)}\n.acid-core-temp em{display:block;height:100%;background:var(--core-acc);transform-origin:0 50%}\n.acid-core-temp>i[data-gl-smear] em{min-width:40%;scale:1.6 1}\n/* The module strip. Each module is up to three bands so a break can tear it. */\n.acid-core-strip{display:flex;align-items:flex-end;gap:4px;height:56px;margin:16px 0 0}\n.acid-core-mod{position:relative;flex:var(--w) 1 0;min-width:0;height:var(--h);translate:var(--mx,0) 0;scale:var(--sx,1) 1;transform-origin:0 50%;--fill:transparent;--rule:var(--acid-rule);--label:var(--dsw-alias-label-tertiary)}\n.acid-core-mod>i{position:absolute;left:0;right:0;top:0;height:100%;background:var(--fill)}\n.acid-core-mod>i:nth-child(n+2){display:none}\n.acid-core-mod[data-gl-cut]>i{display:block}\n.acid-core-mod[data-gl-cut]>i:nth-child(1){height:var(--c1)}\n.acid-core-mod[data-gl-cut]>i:nth-child(2){top:var(--c1);height:calc(var(--c2) - var(--c1));background-position:0 calc(var(--c1) * -1);translate:var(--d2,0) 0}\n.acid-core-mod[data-gl-cut]>i:nth-child(3){top:var(--c2);height:calc(100% - var(--c2));background-position:0 calc(var(--c2) * -1);translate:var(--d3,0) 0}\n.acid-core-mod:after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 1px var(--rule);pointer-events:none}\n.acid-core-mod-label{position:absolute!important;left:3px;bottom:2px;z-index:1;font:900 9px/1 var(--acid-display);color:var(--label);white-space:nowrap}\n.acid-core-mod[data-gl-inv]{--fill:var(--core-dim);--rule:var(--core-dim);--label:var(--core-ink)}\n.acid-core-mod[data-on][data-type=solid]{--fill:var(--core-acc);--rule:var(--core-acc);--label:var(--core-ink)}\n.acid-core-mod[data-on][data-type=hatch]{--fill:repeating-linear-gradient(135deg,var(--core-acc) 0 4px,var(--core-ink) 4px 8px);--rule:var(--core-acc)}\n.acid-core-mod[data-on][data-type=label]{--fill:var(--core-ink);--rule:var(--core-acc);--label:var(--core-acc)}\n.acid-core-mod[data-on][data-type=code]{--fill:repeating-linear-gradient(90deg,var(--core-paper) 0 2px,transparent 2px 4px,var(--core-paper) 4px 5px,transparent 5px 7px,var(--core-paper) 7px 10px,transparent 10px 12px) var(--core-ink);--rule:var(--core-paper)}\n.acid-core-mod[data-on][data-type=white]{--fill:var(--core-paper);--rule:var(--core-fx);--label:var(--core-ink)}\n.acid-core-mod[data-on][data-type=dots]{--fill:radial-gradient(circle,var(--core-acc) 1.2px,transparent 1.6px) 0 0/4px 4px var(--core-ink);--rule:var(--core-acc)}\n.acid-core-mod[data-on][data-gl-inv][data-type=solid]{--fill:var(--core-ink);--label:var(--core-acc)}\n.acid-core-mod[data-on][data-gl-inv][data-type=hatch]{--fill:repeating-linear-gradient(135deg,var(--core-paper) 0 4px,var(--core-ink) 4px 8px);--rule:var(--core-paper)}\n.acid-core-mod[data-on][data-gl-inv][data-type=label]{--fill:var(--core-acc);--label:var(--core-ink)}\n.acid-core-mod[data-on][data-gl-inv][data-type=code]{--fill:repeating-linear-gradient(90deg,var(--core-ink) 0 2px,transparent 2px 4px,var(--core-ink) 4px 5px,transparent 5px 7px,var(--core-ink) 7px 10px,transparent 10px 12px) var(--core-paper)}\n.acid-core-mod[data-on][data-gl-inv][data-type=white]{--fill:var(--core-ink);--label:var(--core-paper)}\n.acid-core-mod[data-on][data-gl-inv][data-type=dots]{--fill:radial-gradient(circle,var(--core-ink) 1.2px,transparent 1.6px) 0 0/4px 4px var(--core-paper);--rule:var(--core-paper)}\n.acid-core-hex{display:flex;justify-content:space-between;gap:12px;margin:10px 0 0;font:500 9px/1 var(--acid-mono);letter-spacing:.16em;color:var(--dsw-alias-label-tertiary)}\n/* One segment per level; taller with effort. The range sits on top, invisible, one thumb per segment. */\n.acid-core-segs{position:relative;display:grid;grid-template-columns:repeat(var(--acid-core-n),minmax(0,1fr));gap:6px;align-items:end;margin-top:16px}\n.acid-core-seg{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;min-width:0;height:calc(40px + var(--i) * var(--acid-core-step));padding:8px;box-shadow:inset 0 0 0 1px var(--acid-rule);color:var(--dsw-alias-label-primary);translate:var(--mx,0) 0}\n.acid-core-seg[data-under]{background:color-mix(in srgb,var(--acid-accent-display) 20%,transparent);box-shadow:inset 0 0 0 1px var(--acid-accent-display)}\n.acid-core-seg[data-on]{background:var(--acid-accent-display);box-shadow:inset 0 0 0 1px var(--acid-accent-display);color:#0B0C0D}\n.acid-core-seg[data-on][data-gl-inv]{background:var(--acid-fx-light,#ECECE8);box-shadow:inset 0 0 0 1px var(--acid-fx-light,#ECECE8);color:var(--acid-fx-dark,#0B0C0D)}\n.acid-core-seg-name{font:700 13px/1 var(--acid-mono);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.acid-core-seg-state{font:500 8px/1 var(--acid-mono);letter-spacing:.12em;opacity:.75;white-space:nowrap;overflow:hidden;max-width:100%}\n.acid-core-segs input[type=range]{position:absolute;inset:0;z-index:3;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;appearance:none;-webkit-appearance:none;background:transparent}\n.acid-core-segs input[type=range]::-webkit-slider-runnable-track{height:100%;background:transparent}\n.acid-core-segs input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:var(--acid-core-thumb,24px);height:80px;border:0;background:transparent}\n.acid-core-segs input[type=range]::-moz-range-thumb{width:var(--acid-core-thumb,24px);height:80px;border:0;background:transparent}\n.acid-core-segs input:disabled{cursor:default}\n.acid-core-segs:has(input:focus-visible) .acid-core-seg[data-on]{outline:2px solid var(--acid-blue);outline-offset:2px}\n.acid-core-hint{margin:8px 0 0;font:500 10px/1.4 var(--acid-mono);letter-spacing:.06em;color:var(--dsw-alias-label-tertiary)}\n.acid-core-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.acid-gl-crush{position:absolute;z-index:4;left:-20px;right:-20px;height:8px;pointer-events:none;background:repeating-linear-gradient(90deg,#0B0C0D 0 2px,transparent 2px 4px)}\n.acid-gl-crush[data-accent]{background:repeating-linear-gradient(90deg,var(--acid-accent-display) 0 2px,transparent 2px 4px)}\n.acid-gl-crush[hidden]{display:none}\n.acid-model-popover-head .acid-model-eyebrow{display:inline-block;color:var(--acid-accent-display);font:12px/1.4 var(--acid-mono)}\n.acid-model-note{display:flex;justify-content:space-between;gap:12px}\n.acid-model-note-code{font:500 11px/1.5 var(--acid-mono);letter-spacing:.06em}\n/* The window layer for Max: two flashes, tearing bands, a hazard frame and the stamp. */\n.acid-rc-window{position:fixed;inset:0;z-index:1200;pointer-events:none;overflow:hidden}\n.acid-rc-flash{position:absolute;inset:0;background:var(--acid-fx-light,#ECECE8);opacity:0}\n.acid-rc-tear{position:absolute;left:0;right:0;background:#0B0C0D;transform:translateX(105%)}\n.acid-rc-tear:nth-of-type(2){top:17%;height:46px}.acid-rc-tear:nth-of-type(3){top:50%;height:18px}.acid-rc-tear:nth-of-type(4){top:68%;height:72px}\n.acid-rc-tear[data-accent]{top:36%;height:10px;background:var(--acid-accent-display)}\n.acid-rc-stamp{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font:900 clamp(80px,12vw,200px)/1 var(--acid-display);font-synthesis:none;color:#ECECE8;-webkit-text-stroke:2px #0B0C0D;text-shadow:10px 10px 0 #0B0C0D;opacity:0;white-space:nowrap}\n.acid-rc-frame{position:absolute;inset:0;opacity:0;border:14px solid transparent;border-image:repeating-linear-gradient(135deg,var(--acid-accent-display) 0 14px,#0B0C0D 14px 28px) 14}\n/* The conversation's \"+\" grid is redrawn on a canvas while the popover is open. */\nhtml[data-acid-chrome=marathon] [data-phase][data-acid-rc-grid]:has([data-composer-card]){background-image:none!important;isolation:isolate}\n.acid-rc-grid{position:absolute;inset:0;z-index:-1;width:100%;height:100%;pointer-events:none}\n/* The effort chip mirrors the core: one bar per tier. */\n.acid-effort-trigger[data-rc] .acid-reason-bars i{opacity:.3}\n.acid-effort-trigger[data-rc=\"1\"] .acid-reason-bars i:nth-child(-n+1),.acid-effort-trigger[data-rc=\"2\"] .acid-reason-bars i:nth-child(-n+2),.acid-effort-trigger[data-rc=\"3\"] .acid-reason-bars i{opacity:1}\nhtml[data-industrial-motion=off] .acid-core-stripe{animation:none!important}\n@media(prefers-reduced-motion:reduce){.acid-core-stripe{animation:none!important}}\n/* Options row contributed by plugins through conversation.input.model.options (e.g. agent-team).\n   The host slot outlet renders a display:contents anchor, so the row box has to be styled through\n   its child rather than the anchor itself. */\n.acid-model-team{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--acid-rule)}\n.acid-model-team:has(>[data-slot]:empty){display:none}\n.acid-model-team [data-slot]>div{--dsw-radius-md:0;--dsw-radius-full:0;--dsw-alias-brand-primary:var(--acid-accent-display);--dsw-alias-switch-thumb:var(--acid-paper);--dsw-alias-label-primary-foreground:var(--acid-ink);border:1px solid var(--acid-rule);border-left:4px solid transparent;background:transparent;min-height:52px;padding:9px 12px;gap:12px;font-size:14px;font-weight:600}\n.acid-model-team [data-slot]>div:has([aria-checked=true]){border-left-color:var(--acid-accent-display)}\n.acid-model-team [data-slot] [class*=infoButton]{color:var(--acid-accent-display)}\n.acid-model-team [data-slot] button[role=switch]{border:0!important;border-radius:0!important;padding:2px!important;box-shadow:inset 0 0 0 1px var(--acid-rule)!important;background:var(--dsw-alias-bg-layer-2)!important}\n.acid-model-team [data-slot] button[role=switch][aria-checked=true]{background:var(--acid-accent-display)!important;box-shadow:inset 0 0 0 1px var(--acid-ink)!important}\n.acid-model-team [data-slot] button[role=switch] span{border-radius:0!important}\n\n/* 02/03: approved 3px registration corners and central press feedback. */\n.acid-fx{overflow:visible;contain:layout;--acid-corner-width:3px}\n.acid-hover-corner{position:absolute;width:11px;height:11px;border:solid currentColor;opacity:0;pointer-events:none}\n.acid-hover-corner.tl{left:0;top:0;border-width:3px 0 0 3px}.acid-hover-corner.tr{right:0;top:0;border-width:3px 3px 0 0}\n.acid-hover-corner.bl{left:0;bottom:0;border-width:0 0 3px 3px}.acid-hover-corner.br{right:0;bottom:0;border-width:0 3px 3px 0}\n.acid-layered[data-acid-key]:is(:hover,:focus-visible)>.acid-fx .acid-hover-corner{opacity:1}\n.acid-hover-line{display:none;position:absolute;left:5px;right:5px;bottom:2px;height:1px;background:currentColor;transform-origin:left;opacity:0}\n.acid-press-fill{position:absolute;inset:0;background:currentColor;opacity:0;pointer-events:none}\n.acid-press-outline{position:absolute;inset:0;border:1px solid currentColor;opacity:0;pointer-events:none}\n/* 04/06/07/10, v3 print slab: one workspace colour printed four ways; columns by event size. */\n.acid-approved-mask{position:absolute;inset:0;z-index:5;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));pointer-events:none;overflow:hidden;--mask-c:var(--acid-ws-context,var(--acid-lime));--mask-ink:var(--acid-ws-context-fore,var(--acid-accent-fore))}\n.acid-approved-mask[data-cols=\"1\"]{grid-template-columns:minmax(0,1fr)}.acid-approved-mask[data-cols=\"2\"]{grid-template-columns:repeat(2,minmax(0,1fr))}.acid-approved-mask[data-cols=\"3\"]{grid-template-columns:repeat(3,minmax(0,1fr))}\n.acid-mask-col{position:relative;display:block;min-width:0;overflow:hidden;background:var(--mask-c);color:var(--mask-ink)}\n.acid-mask-col+.acid-mask-col{box-shadow:inset 1px 0 0 rgba(11,12,13,.28)}\n.acid-mask-col[data-face=dither]{background:radial-gradient(circle,var(--mask-c) 0 1.15px,#0B0C0D 1.35px) 0 0/4px 4px}\n.acid-mask-col[data-face=hud]{background:#0B0C0D;color:var(--mask-c)}\n.acid-mask-hud{position:absolute;inset:0;display:block}\n.acid-mask-plus{position:absolute;left:8px;top:10px;width:9px;height:9px;background:linear-gradient(currentColor,currentColor) 4px 0/1px 9px no-repeat,linear-gradient(currentColor,currentColor) 0 4px/9px 1px no-repeat}\n.acid-mask-barcode{position:absolute;left:10px;top:28px;width:28px;height:14px}\n.acid-mask-label{position:absolute;left:50%;bottom:14px;max-height:calc(100% - 64px);overflow:hidden;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);font:700 11px/1 var(--acid-mono);letter-spacing:.1em;white-space:nowrap;text-transform:uppercase}\n.acid-mask-number{position:absolute;left:50%;bottom:10px;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);font:900 clamp(48px,9vw,140px)/1 var(--acid-display);font-synthesis:none;white-space:nowrap}\n.acid-mask-col[data-face=mark] .acid-ws-mark{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(2);color:var(--mask-ink);--mk-fg:var(--mask-ink);--mk-bg:var(--mask-c)}\n.acid-approved-mask[data-cols=\"1\"] .acid-mask-col,.acid-approved-mask[data-cols=\"2\"] .acid-mask-col{min-height:0}\n.acid-mask-positioned{position:relative}\n.acid-transition-proxy{position:fixed;z-index:2200;overflow:hidden;pointer-events:none!important;isolation:isolate}\n.acid-transition-proxy *{pointer-events:none!important;animation:none!important;transition:none!important}\n.acid-transition-proxy>.acid-approved-mask{z-index:10}\n.acid-dialog,html[data-industrial-acid] .AnXs9G_panel,html[data-industrial-acid] .AnXs9G_options>*,html[data-industrial-acid] .V7pFBG_cardHead{animation:none!important}\n/* Keep the existing native icon controls when Windows hides its collapsed track. */\nhtml[data-industrial-acid][data-windows-titlebar] .mP3x-q_frame[data-sidebar-collapsed]{grid-template-columns:var(--acid-rail-columns,56px minmax(0,1fr) 0px)!important;--dsh-windows-sidebar-width:56px!important}\nhtml[data-industrial-acid][data-windows-titlebar] .mP3x-q_frame[data-sidebar-collapsed] .mP3x-q_handle[data-side=rightbar]{left:calc(100% - min(var(--acid-rail-right-width,0px),max(0px,calc(100% - 456px))))!important}\nhtml[data-industrial-acid][data-windows-titlebar] .wtg9ga_root.wtg9ga_collapsed{padding:23px 10px 6px;--dsh-sidebar-inline-padding:10px}\nhtml[data-industrial-acid] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_regionArea{display:flex}\nhtml[data-industrial-acid] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_newSession{width:36px;height:36px;margin:0 0 12px;padding:0;border-radius:0;clip-path:none}\nhtml[data-industrial-acid] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_panelRow{min-height:36px}\n/* Geometry and dock content are revealed by the approved masks, with no second slide. */\nhtml[data-industrial-acid] .mP3x-q_frame[data-animating],html[data-industrial-acid] .mP3x-q_frame[data-animating] .mP3x-q_handle{transition:none!important}\nhtml[data-industrial-acid] .OUqwTW_panel [data-dockkit-host=dock],html[data-industrial-acid] .OUqwTW_panel [data-dockkit-empty],html[data-industrial-acid] .OUqwTW_panel [data-dockkit-divider]{transition:none!important}\nhtml[data-industrial-acid] .wtg9ga_wide,html[data-industrial-acid] .wtg9ga_fading>*,html[data-industrial-acid] .wtg9ga_railIn>*{animation:none!important;transition:none!important}\nhtml[data-industrial-acid][data-windows-titlebar] .mP3x-q_frame[data-sidebar-collapsed] .OUqwTW_panel[data-sidebar-right-panel=push]{max-width:max(0px,calc(100vw - 456px))}\n/* 05: the scanner is clipped to the real number, never the workspace name. */\n#workspace-index{position:relative;overflow:hidden;display:inline-flex}\n.acid-workspace-scan{position:absolute;top:0;bottom:0;width:3px;background:var(--acid-accent-display);z-index:3;pointer-events:none}\n.acid-digit-old,.acid-digit-calibration{position:absolute;inset:0;display:block;pointer-events:none}.acid-digit-calibration{color:var(--acid-accent-display);z-index:2}\n/* 08: leave the native editor, text nodes, caret and hit areas intact. */\n.acid-accepted-composer{position:relative}\n.acid-composer-fx{position:absolute;inset:0;z-index:1;pointer-events:none;color:var(--acid-accent-display)}\n.acid-composer-fx .acid-composer-line{position:absolute;left:0;right:0;height:1px;background:currentColor;opacity:0}\n.acid-composer-fx .acid-composer-line.top{top:0;transform-origin:left}.acid-composer-fx .acid-composer-line.bottom{bottom:0;transform-origin:right}\n.acid-composer-lamp{position:absolute;right:17px;top:9px;width:5px;height:5px;border:1px solid currentColor;background:var(--dsw-alias-border-l2);opacity:.65}\n.acid-composer-focused>.acid-composer-fx .acid-hover-corner,.acid-composer-focused>.acid-composer-fx .acid-composer-line{opacity:1}\n.acid-composer-focused>.acid-composer-fx .acid-composer-lamp{background:currentColor;opacity:1}\n/* 09: the native renderer continues to append actual provider chunks directly. */\n/* 12: signal real status changes with four squares; never fabricate progress. */\n.acid-signal-queue{display:inline-flex;gap:3px;margin-inline-start:8px;vertical-align:middle;pointer-events:none;color:var(--acid-accent-display)}\n.acid-signal-queue>i{display:block;width:4px;height:4px;background:currentColor}\nhtml[data-industrial-motion=off] .acid-composer-line,html[data-industrial-motion=off] .acid-approved-mask,html[data-industrial-motion=off] .acid-transition-proxy{display:none}\n@media(prefers-reduced-motion:reduce){.acid-fx,.acid-approved-mask,.acid-transition-proxy{display:none}.acid-composer-fx *{animation:none;transition:none}}\n\n/* NEXT sidebar — staggered strips, hover flyout, bottom drawer. */\nhtml[data-industrial-acid]{--acid-card:color-mix(in srgb,var(--acid-sidebar-fore) 86%,var(--acid-sidebar-bg));--acid-card-ink:var(--acid-sidebar-bg);--acid-card-dim:color-mix(in srgb,var(--acid-sidebar-bg) 62%,var(--acid-card));--acid-ws-unit:26px}\n/* 1 — single sidebar mode: the wide/rail switch is retired. */\nhtml[data-acid-sidebar=next] .acid-sidebar-toggle,html[data-acid-sidebar=next] .wtg9ga_toggle{display:none!important}\n/* The icon stack owns navigation while the drawer is closed. */\nhtml[data-acid-sidebar=next] .wtg9ga_root>.wtg9ga_newSession,html[data-acid-sidebar=next] .wtg9ga_root>.wtg9ga_newSessionRow,html[data-acid-sidebar=next] .wtg9ga_root>.wtg9ga_panelList{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important;pointer-events:none!important;margin:0!important}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollRegion{margin:0}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea{grid-template: minmax(0,1fr) / 0 minmax(0,1fr) 0;margin:0}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea:before,html[data-acid-sidebar=next] .wtg9ga_scrollArea:after{display:none}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea>.wtg9ga_regionArea{grid-area:1/2}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea>.wtg9ga_panelList{display:none}\nhtml[data-acid-sidebar=next] .wtg9ga_root:has(>.wtg9ga_footArea[data-acid-drawer=open]) .wtg9ga_scrollArea>.wtg9ga_panelList{position:fixed;display:flex;bottom:34px;left:min(320px,calc(100vw - 24px));width:min(200px,calc(100vw - 320px));max-height:calc(100dvh - var(--acid-header-height) - 46px);overflow:auto;margin:0;padding:8px;background:var(--acid-next-bg);border:1px solid var(--acid-next-line);z-index:81;box-sizing:border-box}\n@media(max-width:540px){html[data-acid-sidebar=next] .wtg9ga_root:has(>.wtg9ga_footArea[data-acid-drawer=open]) .wtg9ga_scrollArea>.wtg9ga_panelList{left:auto;right:0;bottom:34px;width:108px}}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea .wtg9ga_panelEntry{border-inline:0}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea .wtg9ga_panelRow{min-height:30px;margin:0;padding:0 2px;gap:3px;border-inline:0;font-size:11px;color:var(--acid-next-fore)}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea .wtg9ga_panelUnpin{position:static;flex:0 0 16px;width:16px;padding:0;color:var(--acid-next-fore)}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea .wtg9ga_panelEntry:is(:hover,:focus-within),html[data-acid-sidebar=next] .wtg9ga_scrollArea .wtg9ga_moreAnchor .wtg9ga_panelRow:is(:hover,[aria-expanded=true]){background:var(--acid-next-block)}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollArea .wtg9ga_panelEntryActive{background:var(--acid-next-block);box-shadow:inset 2px 0 var(--acid-lime)}\nhtml[data-acid-sidebar=next] .wtg9ga_scrollFade{display:none}\nhtml[data-acid-sidebar=next] .wtg9ga_regionArea{border-top:0;margin-top:0;padding-top:0}\nhtml[data-acid-sidebar=next] .GAkraW_sectionHeader{height:30px;min-height:30px;margin:0 0 6px;padding:0 0 0 2px;border-bottom:1px solid var(--acid-sidebar-rule)}\nhtml[data-acid-sidebar=next] .GAkraW_sectionLabel{font:700 10px/1 var(--acid-mono);letter-spacing:.14em;text-transform:uppercase}\n/* the native workspace hover card would cover the flyout; its path moves into the flyout header */\nhtml[data-acid-sidebar=next] [class*=_card_]:has(>.wnFoaW_hoverContent){display:none!important}\nhtml[data-acid-sidebar=next] [data-slot=\"sidebar.workspaces\"] [class$=\"_exits\"][aria-hidden=\"true\"],html[data-acid-sidebar=next] .GAkraW_fade{display:none!important}\n/* 2 — v3 rail: 113px, two 46px columns, 5px gaps, 16px inset, half-strip offset. */\nhtml[data-industrial-acid]{--acid-next-bg:#1E2022;--acid-next-fore:#E4E5E1;--acid-next-block:#0B0C0D;--acid-next-line:rgba(226,228,224,.22);--acid-next-ink:#0B0C0D;--acid-next-card:#E4E5E1;--acid-next-card-row:#D2D4CF;--acid-next-hazard:var(--acid-lime);--acid-next-hazard-ink:var(--acid-accent-fore)}\nhtml[data-acid-sidebar=next] .mP3x-q_frame:not([data-sidebar-collapsed]){grid-template-columns:var(--acid-side-w) minmax(0,1fr) var(--acid-next-right,0px)!important;--dsh-windows-sidebar-width:var(--acid-side-w)!important}\nhtml[data-acid-sidebar=next] .mP3x-q_frame:not([data-sidebar-collapsed])>.mP3x-q_handle[data-side=sidebar]{display:none!important}\nhtml[data-acid-sidebar=next] .mP3x-q_sidebarCol{width:var(--acid-side-w)!important;min-width:0!important;overflow:visible!important;position:relative;z-index:6;background:var(--acid-next-bg)!important;border-right:1px solid var(--acid-next-line)}\nhtml[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed){position:relative;box-sizing:border-box;width:113px!important;min-width:0!important;max-width:113px!important;height:100%;padding:16px 0 34px 16px!important;background:var(--acid-next-bg)!important;--dsh-sidebar-inline-padding:0px}\nhtml[data-acid-sidebar=next] .wtg9ga_regionArea{overflow:visible!important;min-height:0}\nhtml[data-acid-sidebar=next] [data-slot=\"sidebar.workspaces\"] .GAkraW_root{position:static;min-height:0}\n/* list tools move to the MORE drawer; natives stay mounted near it for menu anchoring */\nhtml[data-acid-sidebar=next] [data-slot=\"sidebar.workspaces\"] .GAkraW_sectionHeader{position:absolute!important;left:0;bottom:40px;width:113px;height:24px!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;opacity:0!important;pointer-events:none!important;overflow:hidden}\nhtml[data-acid-sidebar=next] .GAkraW_listArea,html[data-acid-sidebar=next] .GAkraW_treeBody{min-height:0}\nhtml[data-acid-sidebar=next] .GAkraW_list[data-acid-ws-grid]{display:grid!important;grid-template-columns:46px 46px;column-gap:5px;row-gap:5px;grid-auto-rows:102.5px;align-content:start;width:97px;padding:0 0 5px!important;margin:0!important;box-sizing:content-box;overflow-x:hidden!important;overflow-y:auto!important;scrollbar-width:none}\nhtml[data-acid-sidebar=next] .GAkraW_list[data-acid-ws-grid]::-webkit-scrollbar{display:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]{--acid-next-ink:var(--acid-ws-id-fore,#0B0C0D);position:relative;min-width:0;width:46px;height:auto!important;margin:0!important;padding:0!important;background:var(--acid-ws-id);color:var(--acid-next-ink);transition:filter .12s steps(2),box-shadow .12s steps(2)}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]>*{display:none!important}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]>:first-child{display:block!important;height:100%}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]>:first-child>*{display:block!important;height:100%!important;min-height:0}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]:before{content:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]:after{content:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip][data-acid-ws-active]:before{content:'';position:absolute;right:0;top:50%;width:9px;height:16px;margin-top:-8px;background:#0B0C0D;clip-path:polygon(0 0,100% 50%,0 100%);z-index:2;pointer-events:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip][data-acid-ws-active]:after{content:'';position:absolute;right:1px;top:50%;width:7px;height:12px;margin-top:-6px;background:#fff;clip-path:polygon(0 0,100% 50%,0 100%);z-index:3;pointer-events:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_projectRow{position:relative;display:block!important;height:100%!important;min-height:0!important;box-sizing:border-box;padding:0!important;margin:0!important;background:transparent!important;color:var(--acid-next-ink)!important;border:0!important;border-radius:0!important;cursor:pointer;overflow:hidden}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_projectRow:before{content:attr(data-acid-ordinal);position:absolute;top:10px;left:0;right:0;width:max-content;margin:0 auto;padding:0 0 3px;border-bottom:2px solid currentColor;font:900 14px/1 var(--acid-display);font-synthesis:none;letter-spacing:0;color:var(--acid-next-ink);background:none;box-shadow:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_projectRow:after{content:none}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_folder,html[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_chevron{display:none!important}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_projectText{position:absolute!important;left:0;right:0;bottom:9px;display:block!important;min-width:0;margin:0!important;padding:0!important}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_title{display:block!important;width:max-content!important;margin:0 auto!important;max-height:100px;writing-mode:vertical-rl;text-orientation:sideways;transform:rotate(180deg);color:var(--acid-next-ink)!important;font:700 9px/1 var(--acid-mono);letter-spacing:.06em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_title:empty:before{content:attr(data-acid-fallback);opacity:.7}\n/* Keep the real menu trigger on the strip so its native menu and confirmation stay anchored. */\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_rowActions{position:absolute;left:0;right:0;top:30px;height:22px!important;display:flex!important;justify-content:center;gap:0;z-index:4;opacity:1!important;pointer-events:auto!important}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_rowActions>button{display:none!important}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_rowActions .wnFoaW_iconButton{width:28px;height:20px;color:var(--acid-next-ink);border:1px solid transparent}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_rowActions .wnFoaW_iconButton:is(:hover,:focus-visible){border-color:currentColor;outline:0}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]:hover,html[data-acid-sidebar=next] [data-acid-ws-strip][data-acid-ws-open]{filter:saturate(1.08) brightness(1.04);box-shadow:inset 0 0 0 2px var(--acid-next-ink)}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip] .wnFoaW_projectRow:focus-visible{outline:2px solid #fff;outline-offset:-4px}\n/* 5 — command block: the half-strip slot right of 001, above 002 */\n.acid-ws-commands{grid-column:2;grid-row:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;background:var(--acid-next-block)}\n.acid-ws-command{display:grid;place-items:center;width:22px;height:22px;padding:0;border:1px solid rgba(232,234,230,.72);border-radius:0;background:transparent;color:#E8EAE6;cursor:pointer}\n.acid-ws-command:hover{background:#E8EAE6;color:var(--acid-next-block)}\n.acid-ws-command[aria-pressed=true]{background:var(--acid-ws-first,#C6F500);border-color:var(--acid-ws-first,#C6F500);color:var(--acid-next-block)}\n.acid-ws-command:focus-visible{outline:2px solid #fff;outline-offset:1px}\n/* 3 — conversation card: slides out right of the whole rail, never over strips */\n.acid-ws-flyout{position:fixed;z-index:60;border-top:4px solid var(--acid-ws-id)!important;width:min(320px,calc(100vw - 140px));max-height:min(480px,calc(100vh - 24px));display:flex;flex-direction:column;box-sizing:border-box;background:var(--acid-next-card);color:var(--acid-next-card-ink);border:1px solid var(--acid-next-card-rule);border-left:6px solid var(--acid-ws-id);box-shadow:6px 6px 0 rgba(0,0,0,.55);overflow:hidden}\n.acid-ws-fly-head{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:10px;padding:11px 12px 10px}\n.acid-ws-fly-number{padding-bottom:3px;border-bottom:2px solid currentColor;font:900 24px/.9 var(--acid-display);font-synthesis:none}\n.acid-ws-fly-title{display:flex;flex-direction:column;gap:4px;min-width:0}\n.acid-ws-fly-title strong{font:700 13px/1.15 var(--acid-mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}\n.acid-ws-fly-title em{font:normal 10px/1.1 var(--acid-mono);opacity:.62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.acid-ws-fly-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 12px;border-top:1px solid var(--acid-next-card-rule);border-bottom:1px solid var(--acid-next-card-rule);font:700 9px/1 var(--acid-mono);letter-spacing:.12em}\n.acid-ws-fly-new{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 7px;border:1px solid var(--acid-next-card-ink);border-radius:0;background:transparent;color:inherit;font:700 9px/1 var(--acid-mono);letter-spacing:.08em;cursor:pointer}\n.acid-ws-fly-new b{font-size:13px}\n.acid-ws-fly-new:hover,.acid-ws-fly-new:focus-visible{background:var(--acid-next-card-ink);color:var(--acid-next-card);outline:0}\n.acid-ws-fly-body{position:relative;display:flex;flex-direction:column;min-height:0;flex:1 1 auto}\n.acid-ws-fly-list{display:flex;flex-direction:column;gap:4px;overflow:auto;padding:8px 10px 10px;scrollbar-width:thin;scrollbar-color:transparent transparent}\n.acid-ws-fly-list:hover,.acid-ws-fly-list:focus-within{scrollbar-color:var(--acid-ws-id) transparent}\n.acid-ws-fly-list::-webkit-scrollbar{width:4px}\n.acid-ws-fly-list::-webkit-scrollbar-thumb{background:transparent}\n.acid-ws-fly-list:hover::-webkit-scrollbar-thumb,.acid-ws-fly-list:focus-within::-webkit-scrollbar-thumb{background:var(--acid-ws-id)}\n.acid-ws-fly-more{position:absolute;left:0;right:0;bottom:0;height:34px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:5px;font:700 9px/1 var(--acid-mono);letter-spacing:.1em;color:var(--acid-next-card-ink);background:linear-gradient(to top,var(--acid-next-card) 40%,transparent);pointer-events:none}\n.acid-ws-fly-row{position:relative;display:grid;grid-template-columns:8px minmax(0,1fr) auto;align-items:center;gap:8px;width:100%;min-height:32px;padding:0 10px;border:0;border-radius:0;background:var(--acid-next-card-row);color:inherit;text-align:left;font:12.5px/1.25 var(--dsw-font-family);cursor:pointer}\n.acid-ws-fly-row:hover,.acid-ws-fly-row:focus-visible{background:var(--acid-next-card-ink);color:var(--acid-next-card);outline:0}\n.acid-ws-fly-row[aria-current=true]{font-weight:700;box-shadow:inset 4px 0 0 var(--acid-ws-id)}\n.acid-ws-fly-row[draggable=true]{cursor:grab}\n.acid-ws-fly-row[draggable=true]:active{cursor:grabbing}\n.acid-ws-fly-row[data-drop-side]:before{content:'';position:absolute;inset-inline:0;height:2px;background:currentColor;pointer-events:none}\n.acid-ws-fly-row[data-drop-side=before]:before{top:0}\n.acid-ws-fly-row[data-drop-side=after]:before{bottom:0}\n.acid-ws-fly-dot{box-sizing:border-box;width:7px;height:7px;border:1px solid currentColor;border-radius:50%;opacity:.38}\n.acid-ws-fly-dot[data-status]{border:0;opacity:1}\n.acid-ws-fly-dot[data-status=attention]{background:#BA5A00}\n.acid-ws-fly-dot[data-status=working]{background:#3568E2}\n.acid-ws-fly-dot[data-status=done]{background:#087F52}\n.acid-ws-fly-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.acid-ws-fly-time{font:10px/1 var(--acid-mono);opacity:.7;white-space:nowrap}\n.acid-ws-fly-empty{margin:0;padding:14px 12px;font:10px/1.4 var(--acid-mono);letter-spacing:.1em;opacity:.65}\n.acid-ws-fly-overflow{\n  flex:none;\n  min-height:28px;\n  margin:0 10px 8px;\n  padding:5px 10px;\n  border:1px solid var(--acid-next-card-rule);\n  border-radius:0;\n  background:transparent;\n  color:inherit;\n  text-align:left;\n  font:700 10px/1.3 var(--acid-mono);\n  cursor:pointer;\n}\n.acid-ws-fly-overflow:is(:hover,:focus-visible){background:var(--acid-next-card-ink);color:var(--acid-next-card);outline:0}\n.acid-ws-color{position:relative;flex:none;padding:4px 10px;border-top:1px solid var(--acid-next-card-rule)}\n.acid-ws-color-bar{display:block;width:100%;height:10px;padding:0;border:1px solid var(--acid-next-card-rule);background:var(--acid-ws-id);cursor:pointer}\n.acid-ws-color-bar:focus-visible{outline:1px solid currentColor;outline-offset:2px}\n.acid-ws-color-editor{display:none;position:absolute;inset-inline:0;bottom:100%;padding:8px 10px;border-top:1px solid var(--acid-next-card-rule);background:var(--acid-next-card)}\n.acid-ws-color:is(:hover,:focus-within) .acid-ws-color-editor{display:block}\n.acid-ws-color .acid-color-field{gap:6px}\n.acid-ws-color .acid-color-field>label{font:700 10px/1.2 var(--dsw-font-family)}\n.acid-ws-color .acid-color-inputs{grid-template-columns:36px minmax(0,1fr);gap:8px}\n.acid-ws-color input{box-sizing:border-box;min-width:0;height:30px;border:1px solid var(--acid-next-card-rule);background:var(--acid-next-card-row);color:inherit}\n.acid-ws-color input[type=color]{width:36px;padding:2px;cursor:pointer}\n.acid-ws-color input[type=text]{width:100%;padding:0 8px;font:12px/1 var(--acid-mono)}\n.acid-ws-color input[aria-invalid=true]{outline:1px solid var(--dsw-alias-state-error-primary)}\n.acid-ws-color-reset{margin-top:4px;padding:2px 0;border:0;background:transparent;color:inherit;font:11px/1.2 var(--dsw-font-family);text-decoration:underline;cursor:pointer}\n.acid-ws-color-reset:disabled{opacity:.4;cursor:default}\nhtml[data-industrial-acid]{--acid-next-card:#FFFFFF;--acid-next-card-ink:#111511;--acid-next-card-row:#F2F2F2;--acid-next-card-rule:#C8CBC4}\nhtml[data-industrial-acid][data-industrial-mode=night]{--acid-next-card:#000000;--acid-next-card-ink:#FFFFFF;--acid-next-card-row:#151515;--acid-next-card-rule:#555555}\n/* 6 — MORE drawer: 34px hazard bar; opens as an overlay panel above it */\nhtml[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_footArea{position:absolute!important;left:0;right:0;bottom:0;z-index:8;box-sizing:border-box;height:34px;max-height:34px;margin:0!important;padding:0!important;border:0!important;overflow:hidden;background:var(--acid-next-bg)}\nhtml[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_footArea[data-acid-drawer=open]{position:fixed!important;left:0;right:auto;bottom:0;width:min(320px,calc(100vw - 24px));height:auto;max-height:min(560px,calc(100vh - 160px));overflow:auto;padding:10px 12px 44px!important;background:var(--acid-sidebar-bg);color:var(--acid-sidebar-fore);border:1px solid var(--acid-next-line)!important;box-shadow:6px -6px 0 rgba(0,0,0,.45);z-index:80;clip-path:none;animation:none}\n@keyframes acid-drawer-rise{from{transform:translateY(12px);opacity:.72}to{transform:none;opacity:1}}\n/* keep sidebar column above center while the fixed drawer is up */\nhtml[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed):has(>.wtg9ga_footArea[data-acid-drawer=open]),html[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed):has(>.wtg9ga_footArea:focus-within),html[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed):has(.acid-drawer-handle[aria-expanded=true]){z-index:80}\nhtml[data-acid-sidebar=next] .mP3x-q_sidebarCol:has(.wtg9ga_footArea[data-acid-drawer=open]),html[data-acid-sidebar=next] .mP3x-q_sidebarCol:has(.acid-drawer-handle[aria-expanded=true]){z-index:80;isolation:isolate}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-footer,html[data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer{position:static!important}\nhtml[data-industrial-acid] .acid-drawer{display:flex;flex-direction:column;width:100%}\nhtml[data-industrial-acid] .acid-drawer-handle{position:absolute;left:0;right:0;bottom:0;z-index:3;display:grid;place-items:center;width:100%;height:34px;margin:0;padding:0;border:0;border-top:1px solid var(--acid-next-line);border-radius:0;background:repeating-linear-gradient(135deg,var(--acid-next-hazard) 0 7px,var(--acid-next-hazard-ink) 7px 14px);color:var(--acid-next-hazard-ink);cursor:pointer}\nhtml[data-industrial-acid] .acid-drawer-label{display:inline-flex;align-items:center;gap:4px;padding:3px 5px 2px;background:var(--acid-next-hazard);font:700 9px/1 var(--acid-mono);letter-spacing:.14em;white-space:nowrap;box-shadow:0 0 0 2px var(--acid-next-hazard-ink)}\nhtml[data-industrial-acid] .acid-drawer-chevron{display:inline-block;font-size:9px;transition:transform .18s steps(2)}\nhtml[data-industrial-acid] .acid-drawer-handle:focus-visible{outline:2px solid #fff;outline-offset:-3px}\nhtml[data-industrial-acid] .wtg9ga_footArea[data-acid-drawer=open] .acid-drawer-chevron{transform:rotate(180deg)}\n.acid-drawer-tools{display:grid;gap:4px;padding:2px 0 8px;border-bottom:1px solid var(--acid-sidebar-rule);margin-bottom:6px}\n.acid-drawer-tool{display:grid;grid-template-columns:18px minmax(0,1fr);align-items:center;gap:8px;height:28px;padding:0 6px;border:1px solid var(--acid-sidebar-rule);border-radius:0;background:transparent;color:inherit;font:600 11px/1 var(--dsw-font-family);text-align:left;cursor:pointer}\n.acid-drawer-tool:hover,.acid-drawer-tool:focus-visible{background:var(--acid-sidebar-hover);outline:0}\n.acid-drawer-tool-icon{display:grid;place-items:center}\n.acid-drawer-tool-icon svg{width:15px;height:15px}\nhtml[data-industrial-acid] .acid-drawer-body,html[data-industrial-acid] .wtg9ga_footArea[data-acid-drawer] .wtg9ga_settingsArea{display:grid;grid-template-rows:0fr;overflow:hidden;opacity:0;visibility:hidden;transition:grid-template-rows .22s cubic-bezier(.2,.8,.2,1),opacity .14s,visibility 0s .22s}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea[data-acid-drawer=open] .acid-drawer-body{display:flex!important;flex-direction:column;grid-template-rows:none!important;overflow:visible!important;opacity:1!important;visibility:visible!important;max-height:none!important}\nhtml[data-industrial-acid] .wtg9ga_footArea[data-acid-drawer] .wtg9ga_settingsArea{max-height:0;transition:max-height .22s cubic-bezier(.2,.8,.2,1),opacity .14s,visibility 0s .22s}\nhtml[data-industrial-acid] .acid-drawer-body>*{min-height:0}\nhtml[data-industrial-acid] .wtg9ga_footArea[data-acid-drawer=open] .acid-drawer-body{grid-template-rows:1fr;opacity:1;visibility:visible;transition:grid-template-rows .22s cubic-bezier(.2,.8,.2,1),opacity .14s .04s,visibility 0s}\nhtml[data-industrial-acid] .wtg9ga_footArea[data-acid-drawer=open] .wtg9ga_settingsArea{max-height:48px;opacity:1;visibility:visible;transition:max-height .22s cubic-bezier(.2,.8,.2,1),opacity .14s .04s,visibility 0s}\nhtml[data-industrial-acid] .wtg9ga_footArea[data-acid-drawer=open] .acid-drawer-chevron{transform:rotate(180deg)}\nhtml[data-industrial-acid] .acid-drawer-body .acid-mode-switch{padding-top:6px}\n/* reduced / off motion */\nhtml[data-industrial-motion=off] [data-acid-ws-strip],html[data-industrial-motion=off] .acid-ws-flyout,html[data-industrial-motion=off] .acid-ws-flyout:after,html[data-industrial-motion=off] .acid-drawer-body,html[data-industrial-motion=off] .wtg9ga_settingsArea,html[data-industrial-motion=off] .acid-drawer-chevron{animation:none!important;transition:none!important}\nhtml[data-industrial-motion=off] .acid-ws-flyout:after{display:none}\n@media(prefers-reduced-motion:reduce){[data-acid-ws-strip],.acid-ws-flyout,.acid-ws-flyout:after,.acid-drawer-body,.wtg9ga_settingsArea,.acid-drawer-chevron{animation:none!important;transition:none!important}.acid-ws-flyout:after{display:none}}\nhtml[data-acid-sidebar=next] .wtg9ga_root:not(.wtg9ga_collapsed)>.wtg9ga_footArea[data-acid-drawer=open] :is(.acid-drawer-body,.wtg9ga_settingsArea){grid-template-rows:none;max-height:none;opacity:1;visibility:visible;overflow:visible}\nhtml[data-industrial-motion=off] .wtg9ga_footArea,html[data-industrial-motion=off] .acid-ws-command{animation:none!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){.wtg9ga_footArea,.acid-ws-command{animation:none!important;transition:none!important}}\n/* strip area is its own scroll container ending exactly at the drawer's top edge */\nhtml[data-acid-sidebar=next] .wtg9ga_regionArea,html[data-acid-sidebar=next] [data-slot=\"sidebar.workspaces\"] .GAkraW_root,html[data-acid-sidebar=next] .GAkraW_listArea,html[data-acid-sidebar=next] .GAkraW_treeBody{display:flex!important;flex-direction:column;flex:1 1 auto;min-height:0!important;max-height:100%}\nhtml[data-acid-sidebar=next] .GAkraW_list[data-acid-ws-grid]{flex:1 1 auto;min-height:0!important;max-height:100%}\n/* drawer rows: one grey frame for every row; bracket accent only on the hovered/focused row */\nhtml[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_root,html[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_anchor{display:block!important;width:100%}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea :is(.acid-drawer-tool,.acid-mode-switch button,.acid-palette-shortcut){border:1px solid var(--acid-sidebar-rule)!important;border-radius:0!important;outline:0;box-shadow:none!important}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_trigger{display:flex!important;align-items:center;gap:8px;width:100%!important;min-height:0;margin-top:4px;padding:8px!important;box-sizing:border-box;background:transparent}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-layered>.acid-fx :is(.acid-hover-corner,.acid-hover-line){opacity:0!important}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-layered:is(:hover,:focus-visible)>.acid-fx .acid-hover-corner{opacity:1!important;transform:none!important}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .wtg9ga_settingsArea{overflow:visible!important;padding:0!important;margin:0!important}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .AnXs9G_triggerRow{margin:0!important;padding:0!important;width:100%}\n\n/* v3d: day / night / follow as three side-by-side keys; no clipped overlay */\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-mode-switch{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;width:100%;flex-direction:row;flex-wrap:nowrap;padding-top:6px}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-mode-switch button{display:inline-flex!important;flex:none;width:auto;min-width:0;min-height:32px;padding:5px 4px;justify-content:center;gap:3px;font-size:10px}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-mode-switch button>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer-body{display:flex!important;flex-direction:column;grid-template-rows:none!important;overflow:visible;gap:2px}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer-body>*{min-height:auto}\n/* 更多: identity colour border + icon (same language as palette swatch / workspace id) */\nhtml[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_trigger,html[data-acid-sidebar=next] .wtg9ga_footArea .AnXs9G_trigger{border:1px solid var(--acid-accent-display)!important;color:var(--acid-accent-display)!important}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_trigger svg,html[data-acid-sidebar=next] .wtg9ga_footArea .AnXs9G_trigger svg{stroke:currentColor;fill:none;color:inherit}\nhtml[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_label,html[data-acid-sidebar=next] .wtg9ga_footArea ._5Qcc8a_trigger span{color:inherit}\n@keyframes acid-ws-attention{0%{opacity:1}50%{opacity:.4}}\n/* 7 — idle strips are grey; the current strip, a hovered strip and an open flyout show their colour.\n   The whole skin follows that colour (client.js), so the rail reads as one selector. */\nhtml[data-industrial-acid]{--acid-next-idle:#3A3D40;--acid-next-idle-ink:#B4B8B1}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]{transition:background-color .16s,filter .12s steps(2),box-shadow .12s steps(2)}\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]:not([data-acid-ws-active]):not([data-acid-ws-open]):not(:hover):not(:focus-within):not([data-acid-ws-status=working]):not([data-acid-ws-status=attention]){background:var(--acid-next-idle);--acid-next-ink:var(--acid-next-idle-ink);--acid-strip-bg:var(--acid-next-idle)}\n/* 8 — collapsed (Ctrl+B or the fourth command key): one thin colour line per workspace */\nhtml[data-industrial-acid][data-acid-sidebar=thin]:not([data-acid-sidebar=next]) .mP3x-q_frame[data-sidebar-collapsed]{grid-template-columns:var(--acid-side-w) minmax(0,1fr) var(--acid-next-right,0px)!important;--dsh-windows-sidebar-width:var(--acid-side-w)!important}\nhtml[data-acid-sidebar=thin] .mP3x-q_frame[data-sidebar-collapsed]>.mP3x-q_handle[data-side=sidebar]{display:none!important}\nhtml[data-acid-sidebar=thin] .mP3x-q_sidebarCol{position:relative;width:var(--acid-side-w)!important;min-width:0!important;overflow:visible!important;background:var(--acid-next-bg)!important;border-right:1px solid var(--acid-next-line)}\nhtml[data-acid-sidebar=thin] .mP3x-q_sidebarCol>:not(.acid-thin-rail){display:none!important}\n.acid-thin-rail{position:absolute;inset:0 auto 0 0;width:18px;box-sizing:border-box;z-index:6;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0 14px;overflow-x:visible;overflow-y:auto;scrollbar-width:none;background:var(--acid-next-bg)}\n.acid-thin-rail::-webkit-scrollbar{display:none}\n.acid-thin-expand{flex:none;display:grid;place-items:center;width:14px;height:24px;margin-bottom:4px;padding:0;border:0;border-radius:0;background:var(--acid-lime);color:var(--acid-accent-fore);font:900 11px/1 var(--acid-mono);cursor:pointer}\n.acid-thin-expand:is(:hover,:focus-visible){outline:1px solid #fff;outline-offset:1px}\n.acid-thin-line{flex:none;width:4px;height:34px;padding:0;border:0;border-radius:0;background:var(--acid-next-idle);cursor:pointer;transition:width .14s cubic-bezier(.2,.8,.2,1),background-color .14s}\n.acid-thin-line[data-active]{width:6px;background:var(--acid-ws-id)}\n.acid-thin-line:is(:hover,:focus-visible){width:10px;background:var(--acid-ws-id);outline:0}\n.acid-thin-line[data-status=working]{background-image:repeating-linear-gradient(180deg,transparent 0 5px,rgba(255,255,255,.75) 5px 7px);animation:acid-thin-working 1s linear infinite}\n@keyframes acid-thin-working{from{background-position:0 0}to{background-position:0 14px}}\n.acid-thin-line[data-status=attention]{box-shadow:0 0 0 1px #fff;animation:acid-ws-attention 1.2s steps(1,end) infinite}\n.acid-thin-line[data-status=done]{box-shadow:inset 0 5px 0 #fff}\n.acid-thin-tip{position:fixed;z-index:70;display:flex;align-items:center;gap:8px;transform:translateY(-50%);padding:6px 10px 6px 8px;background:var(--acid-next-card);color:var(--acid-next-card-ink);border-left:6px solid var(--acid-ws-id);box-shadow:4px 4px 0 rgba(0,0,0,.5);font:700 11px/1 var(--acid-mono);letter-spacing:.06em;white-space:nowrap;pointer-events:none;text-transform:uppercase}\n.acid-thin-tip b{font:900 13px/1 var(--acid-display)}\nhtml[data-industrial-motion=off] .acid-thin-line{animation:none!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){.acid-thin-line{animation:none!important;transition:none!important}}\n/* 9 — fold / unfold: one width eases (no mask); flat blocks fly between strips and lines (railMorph) */\n@property --acid-side-w{syntax:'<length>';inherits:true;initial-value:113px}\nhtml[data-industrial-acid][data-acid-sidebar=thin]{--acid-side-w:18px}\nhtml[data-industrial-acid]:is([data-acid-sidebar=next],[data-acid-sidebar=thin]){transition:--acid-side-w .46s cubic-bezier(.7,0,.2,1)}\nhtml[data-industrial-acid][data-industrial-motion=quiet]:is([data-acid-sidebar=next],[data-acid-sidebar=thin]){transition-duration:.16s}\nhtml[data-industrial-acid][data-industrial-motion=off]{transition:none!important}\n@media(prefers-reduced-motion:reduce){html[data-industrial-acid]{transition:none!important}}\n/* while the column grows, the 113px content inside it is revealed by the edge instead of spilling over the page */\nhtml[data-acid-rail-morph] .mP3x-q_sidebarCol{clip-path:inset(0)}\n.acid-rail-morph{position:fixed;inset:0;z-index:12;pointer-events:none;contain:strict}\n.acid-rail-ghost{position:absolute;transform-origin:0 0;will-change:transform,opacity}\n/* 10 — workspace marks: a flat symbol under the number, in strip ink. The session state plays on\n   the mark itself: running animates the family's own motion plus a scan line, needs-you inverts in\n   hard steps, an unread completion is framed and stamped, an aborted run is struck through. */\nhtml[data-acid-sidebar=next] [data-acid-ws-strip]>.acid-ws-mark-host{display:block!important;position:absolute;top:54px;left:6px;z-index:2;width:34px;height:40px;pointer-events:none;color:var(--acid-next-ink);--mk-fg:var(--acid-next-ink);--mk-bg:var(--acid-strip-bg,var(--acid-ws-id))}\n.acid-ws-mark{position:relative;display:block;width:34px;height:40px}\n.acid-ws-mark-body,.acid-ws-mark-svg{display:block;width:34px;height:40px}\n.acid-ws-mark svg *{transform-box:view-box}\n.acid-ws-mark text{font-family:var(--acid-mono)}\n.acid-ws-mark-scan{position:absolute;left:-3px;right:-3px;top:0;height:2px;background:currentColor;opacity:.55;animation:acid-mk-scan 1.1s linear infinite}\n.acid-ws-mark-badge{position:absolute;top:-3px;right:-3px;display:grid;place-items:center;width:11px;height:11px;background:currentColor;animation:acid-mk-stamp .5s cubic-bezier(.2,.8,.2,1) both}\n.acid-ws-mark-slash{position:absolute;inset:0}\n@keyframes acid-mk-scan{from{transform:translateY(0)}to{transform:translateY(40px)}}\n@keyframes acid-mk-row{0%,100%{opacity:.22}25%,45%{opacity:1}}\n@keyframes acid-mk-bars{from{transform:translateX(0)}to{transform:translateX(-28px)}}\n@keyframes acid-mk-dot{0%,49%{opacity:1}50%,100%{opacity:.15}}\n@keyframes acid-mk-march-r{from{transform:translateX(0)}to{transform:translateX(6px)}}\n@keyframes acid-mk-march-l{from{transform:translateX(0)}to{transform:translateX(-6px)}}\n@keyframes acid-mk-step{0%{transform:rotate(0)}25%{transform:rotate(90deg)}50%{transform:rotate(180deg)}75%{transform:rotate(270deg)}100%{transform:rotate(360deg)}}\n@keyframes acid-mk-pulse{0%,100%{transform:scale(1)}50%{transform:scale(.78)}}\n@keyframes acid-mk-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(2px)}}\n@keyframes acid-mk-invert{0%,49.9%{background:transparent;color:var(--mk-fg)}50%,100%{background:var(--mk-fg);color:var(--mk-bg)}}\n@keyframes acid-mk-stamp{0%{transform:scale(1.9);opacity:0}60%{transform:scale(.9);opacity:1}100%{transform:scale(1);opacity:1}}\n@keyframes acid-mk-glitch{0%,86%,100%{transform:translateX(0);clip-path:inset(0)}88%{transform:translateX(3px);clip-path:inset(0 0 55% 0)}90%{transform:translateX(-2px);clip-path:inset(40% 0 0 0)}92%{transform:translateX(0);clip-path:inset(0)}}\n.acid-ws-mark[data-state=working][data-family=totem] .mk-px{animation:acid-mk-row .9s ease-in-out infinite}\n.acid-ws-mark[data-state=working][data-family=data] .mk-bars{animation:acid-mk-bars 1.6s linear infinite}\n.acid-ws-mark[data-state=working][data-family=data] .mk-dot{animation:acid-mk-dot .8s steps(1,end) infinite}\n.acid-ws-mark[data-state=working][data-family=hazard] .mk-stripes[data-dir=\"1\"]{animation:acid-mk-march-r .45s linear infinite}\n.acid-ws-mark[data-state=working][data-family=hazard] .mk-stripes[data-dir=\"-1\"]{animation:acid-mk-march-l .45s linear infinite}\n.acid-ws-mark[data-state=working][data-family=hazard] .mk-icon{animation:acid-mk-nudge .9s steps(2,end) infinite}\n.acid-ws-mark[data-state=working][data-family=registration] .mk-corners{transform-origin:17px 20px;animation:acid-mk-step 2s steps(4,end) infinite}\n.acid-ws-mark[data-state=working][data-family=registration] .mk-glyph{transform-origin:17px 20px;animation:acid-mk-pulse 1s ease-in-out infinite}\n.acid-ws-mark[data-state=attention]{outline:2px solid currentColor;outline-offset:1px;animation:acid-mk-invert 1s steps(1,end) infinite}\n.acid-ws-mark[data-state=done]{outline:1.5px solid currentColor;outline-offset:2px}\n.acid-ws-mark[data-state=aborted] .acid-ws-mark-body{opacity:.4;animation:acid-mk-glitch 2.6s steps(1,end) infinite}\n.acid-thin-line:is([data-status=working],[data-status=attention]){background-color:var(--acid-ws-id)}\n/* Collapsed: lines are too thin for a mark, so the hover tag carries it with the state. */\n.acid-thin-tip-mark{display:block;flex:none;padding:3px;background:var(--acid-ws-id);color:var(--acid-thin-ink,#0B0C0D);--mk-fg:var(--acid-thin-ink,#0B0C0D);--mk-bg:var(--acid-ws-id)}\n.acid-thin-tip-text{display:flex;flex-direction:column;gap:5px}\n.acid-thin-tip-state{font:500 10px/1 var(--acid-mono);letter-spacing:.08em;opacity:.7}\nhtml[data-industrial-motion=quiet] .acid-ws-mark-scan{display:none}\nhtml[data-industrial-motion=off] .acid-ws-mark,html[data-industrial-motion=off] .acid-ws-mark *{animation:none!important}\nhtml[data-industrial-motion=off] .acid-ws-mark-scan{display:none}\nhtml[data-industrial-motion=off] .acid-ws-mark[data-state=attention]{background:var(--mk-fg);color:var(--mk-bg)}\n@media(prefers-reduced-motion:reduce){.acid-ws-mark,.acid-ws-mark *{animation:none!important}.acid-ws-mark-scan{display:none}.acid-ws-mark[data-state=attention]{background:var(--mk-fg);color:var(--mk-bg)}}\n/* 11 — SYS drawer handle: quiet by default (grip + today's token meter), hazard only on a real\n   alert, the workspace colour while open. */\nhtml[data-industrial-acid] .acid-drawer-handle[data-state]{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 9px;box-sizing:border-box;background:#161818;border-top:1px solid var(--acid-next-line);color:#ECECE8;cursor:pointer}\nhtml[data-industrial-acid] .acid-drawer-handle[data-state] .acid-drawer-label{padding:0;background:none;box-shadow:none;color:inherit;font:700 9px/1 var(--acid-mono);letter-spacing:.08em}\n.acid-drawer-grip{display:block;flex:none;width:13px;height:10px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 3px);opacity:.55}\n.acid-drawer-meter{display:flex;flex:none;gap:2px}\n.acid-drawer-meter>i{display:block;width:5px;height:5px;box-shadow:inset 0 0 0 1px #3A3D3D}\n.acid-drawer-meter>i[data-on]{background:currentColor;box-shadow:inset 0 0 0 1px currentColor}\nhtml[data-industrial-acid] .acid-drawer-handle[data-state] .acid-drawer-chevron{transform:none!important;font:700 9px/1 var(--acid-mono);letter-spacing:.06em;color:#9A9E9C;white-space:nowrap}\nhtml[data-industrial-acid] .acid-drawer-handle[data-state=alert]{background:repeating-linear-gradient(135deg,#FFE600 0 8px,#0B0C0D 8px 16px);background-size:22.6px 22.6px;color:#0B0C0D;border-top-color:#0B0C0D;animation:acid-sys-march .9s linear infinite}\nhtml[data-industrial-acid] .acid-drawer-handle[data-state=alert] :is(.acid-drawer-label,.acid-drawer-chevron){padding:4px 5px 3px;background:#FFE600;box-shadow:0 0 0 2px #0B0C0D;color:#0B0C0D}\n.acid-drawer-handle[data-state=alert] :is(.acid-drawer-grip,.acid-drawer-meter){display:none}\nhtml[data-industrial-acid] .acid-drawer-handle[data-state=open]{background:var(--acid-ws-context,var(--acid-lime));color:var(--acid-ws-context-fore,var(--acid-accent-fore));border-top-color:transparent}\nhtml[data-industrial-acid] .acid-drawer-handle[data-state=open] .acid-drawer-chevron{color:inherit}\n@keyframes acid-sys-march{from{background-position:0 0}to{background-position:22.6px 0}}\nhtml[data-industrial-motion=off] .acid-drawer-handle[data-state=alert]{animation:none}\n@media(prefers-reduced-motion:reduce){.acid-drawer-handle[data-state=alert]{animation:none}}\n/* 12 — 01 COLOR SYSTEM dialog */\n.acid-dialog.acid-cs-dialog{width:min(900px,calc(100vw - 36px))}\n.acid-color-system{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:0;margin-top:6px;border:1px solid var(--acid-rule)}\n.acid-cs-col{display:flex;flex-direction:column;gap:14px;min-width:0;padding:16px}\n.acid-cs-col+.acid-cs-col{border-left:1px solid var(--acid-rule)}\n.acid-cs-block{display:flex;flex-direction:column;gap:10px}\n.acid-cs-head{display:flex;align-items:baseline;gap:9px;padding-bottom:9px;border-bottom:1px solid var(--acid-rule)}\n.acid-cs-head>span:first-child{font:500 9px/1 var(--acid-mono);color:var(--dsw-alias-label-tertiary)}\n.acid-cs-head>b{font:700 11px/1 var(--acid-mono);letter-spacing:.08em}\n.acid-cs-head>span:last-child{font:13px/1 var(--dsw-font-family);color:var(--dsw-alias-label-secondary)}\n.acid-cs-note{margin:-4px 0 0;font:12px/1.4 var(--dsw-font-family);color:var(--dsw-alias-label-secondary)}\n.acid-cs-sets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.acid-cs-set{display:flex;flex-direction:column;gap:7px;padding:9px;border:1px solid var(--acid-rule);border-radius:0;background:transparent;color:inherit;text-align:left;cursor:pointer}\n.acid-cs-set[aria-pressed=true]{border-color:var(--dsw-alias-label-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-label-primary)}\n.acid-cs-set-name{display:flex;justify-content:space-between;align-items:baseline;gap:6px}\n.acid-cs-set-name>b{font:700 10px/1 var(--acid-mono);letter-spacing:.08em}\n.acid-cs-set-name>span{font:12px/1 var(--dsw-font-family);color:var(--dsw-alias-label-secondary)}\n.acid-cs-set-strip{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:2px}\n.acid-cs-set-strip>i{display:block;height:13px}\n.acid-cs-list{display:flex;flex-direction:column;max-height:min(360px,calc(100dvh - 360px));overflow:auto;border:1px solid var(--acid-rule)}\n.acid-cs-ws+.acid-cs-ws{border-top:1px solid var(--acid-rule)}\n.acid-cs-ws[data-open]{background:var(--dsw-alias-interactive-bg-hover);box-shadow:inset 3px 0 0 var(--acid-ws-id)}\n.acid-cs-row{display:flex;align-items:center;gap:10px;width:100%;padding:7px 8px;border:0;border-radius:0;background:transparent;color:inherit;text-align:left;cursor:pointer}\n.acid-cs-row:hover{background:var(--dsw-alias-interactive-bg-hover)}\n.acid-cs-row:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:-2px}\n.acid-cs-mark{display:block;flex:none;width:26px;height:30px;padding:3px 4px;box-sizing:border-box;overflow:hidden;background:var(--acid-ws-id);color:var(--acid-ws-id-fore,#0B0C0D);--mk-fg:var(--acid-ws-id-fore,#0B0C0D);--mk-bg:var(--acid-ws-id)}\n.acid-cs-mark>.acid-ws-mark{transform:scale(.53);transform-origin:0 0}\n.acid-cs-num{flex:none;width:32px;font:700 12px/1 var(--acid-mono)}\n.acid-cs-name{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}\n.acid-cs-name>span{font:700 11px/1.1 var(--acid-mono);letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.acid-cs-name>small{font:500 9px/1.1 var(--acid-mono);color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.acid-cs-tag{flex:none;padding:3px 5px;border:1px solid var(--acid-rule);font:700 8px/1 var(--acid-mono);letter-spacing:.08em;color:var(--dsw-alias-label-secondary)}\n.acid-cs-tag[data-custom]{background:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-base)}\n.acid-cs-swatch{flex:none;width:18px;height:18px;background:var(--acid-ws-id);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}\n.acid-cs-row>code{flex:none;width:60px;font:500 10px/1 var(--acid-mono)}\n.acid-cs-edit{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:4px 10px 12px 44px}\n.acid-cs-picks{display:flex;gap:5px}\n.acid-cs-picks>button{width:20px;height:20px;padding:0;border:0;border-radius:0;cursor:pointer}\n.acid-cs-picks>button[aria-pressed=true]{outline:2px solid var(--dsw-alias-label-primary);outline-offset:2px}\n.acid-cs-edit .acid-color-field{flex:1;min-width:200px}\n.acid-cs-reset,.acid-cs-foot>button{padding:6px 10px;border:1px solid var(--acid-rule);border-radius:0;background:transparent;color:inherit;font:12px/1 var(--dsw-font-family);cursor:pointer}\n.acid-cs-reset:disabled{opacity:.45;cursor:default}\n.acid-cs-seg{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);border:1px solid var(--acid-rule)}\n.acid-cs-seg>button{padding:8px 0;border:0;border-radius:0;background:transparent;color:inherit;font:12px/1 var(--dsw-font-family);cursor:pointer}\n.acid-cs-seg>button+button{border-left:1px solid var(--acid-rule)}\n.acid-cs-seg>button[aria-pressed=true]{background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-base);font-weight:700}\n.acid-cs-contrast{display:flex;align-items:center;gap:8px;margin:0;font:12px/1.3 var(--dsw-font-family);color:var(--dsw-alias-label-secondary)}\n.acid-cs-contrast>b{padding:3px 6px;background:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-base);font:700 10px/1 var(--acid-mono)}\n.acid-cs-follow{display:grid;grid-template-columns:minmax(0,1fr) 150px;align-items:center;gap:10px}\n.acid-cs-follow>span{display:flex;flex-direction:column;gap:3px;font:13px/1.2 var(--dsw-font-family)}\n.acid-cs-follow small{font-size:11px;color:var(--dsw-alias-label-secondary)}\n.acid-cs-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding:12px 0 0;border-top:1px solid var(--acid-rule);font:12px/1 var(--dsw-font-family);color:var(--dsw-alias-label-secondary)}\n@media(max-width:760px){.acid-color-system{grid-template-columns:minmax(0,1fr)}.acid-cs-col+.acid-cs-col{border-left:0;border-top:1px solid var(--acid-rule)}.acid-cs-row>code,.acid-cs-tag{display:none}}\n\n/* Icon picker: the same four generators at fixed seeds, so every candidate still belongs to the\n   skin's own mark language. AUTO is the id-derived mark the workspace would have had. */\n.acid-cs-marks{display:flex;align-items:stretch;flex-wrap:wrap;gap:4px;width:100%;padding-top:10px;border-top:1px solid var(--acid-rule)}\n.acid-cs-mark-auto{display:flex;flex-direction:column;justify-content:center;gap:3px;min-width:78px;padding:0 9px;border:1px solid var(--acid-rule);border-radius:0;background:transparent;color:inherit;text-align:left;cursor:pointer}\n.acid-cs-mark-auto[data-on]{background:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-label-primary);color:var(--dsw-alias-bg-base)}\n.acid-cs-mark-auto>b{font:700 9px/1 var(--acid-mono);letter-spacing:.1em}\n.acid-cs-mark-auto>small{font:500 9px/1.15 var(--acid-mono);opacity:.72}\n.acid-cs-mark-pick{display:grid;place-items:center;width:32px;height:36px;padding:2px;border:1px solid var(--acid-rule);border-radius:0;background:transparent;cursor:pointer}\n.acid-cs-mark-pick:hover{border-color:var(--dsw-alias-label-primary)}\n.acid-cs-mark-pick[data-on]{border-color:var(--dsw-alias-label-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-label-primary)}\n.acid-cs-mark-pick:focus-visible{outline:2px solid var(--dsw-focus-ring-color);outline-offset:2px}\n.acid-cs-mark-pick>.acid-cs-mark{pointer-events:none}\n.acid-token-activity{width:100%;min-width:0;margin:12px 0 7px;color:var(--acid-sidebar-fore);box-sizing:border-box}\n.acid-token-heading{display:flex;align-items:center;gap:6px;min-height:20px;margin-bottom:5px;font:9px/1.3 var(--acid-mono)}\n.acid-token-toggle{display:flex;align-items:center;gap:6px;flex:1;min-width:0;min-height:28px;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}\n.acid-token-toggle>span{letter-spacing:.025em;white-space:nowrap}.acid-token-toggle>strong{margin-left:auto;font:11px/1.3 var(--acid-mono);white-space:nowrap;font-variant-numeric:tabular-nums}\n.acid-token-toggle:hover{background:var(--acid-sidebar-hover)}.acid-token-chevron{font:18px/1 var(--dsw-font-family);transform:rotate(90deg);transition:transform .18s}.acid-token-toggle[aria-expanded=false] .acid-token-chevron{transform:rotate(0)}\n.acid-token-calendar[hidden]{display:none}.acid-token-activity[data-token-collapsed=true] .acid-token-heading{margin-bottom:0}\n.acid-token-config{display:grid;place-items:center;width:22px;height:22px;padding:0;border:0;background:transparent;color:inherit;cursor:pointer;font:14px/1 var(--dsw-font-family)}\n.acid-token-config:hover{background:var(--acid-sidebar-hover)}\n.acid-token-chart{position:relative}.acid-token-months{display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:3px;height:15px;font:9px/1 var(--dsw-font-family);opacity:.75}.acid-token-months>span{white-space:nowrap}\n.acid-token-months>span:last-child{justify-self:end}\n.acid-token-grid{display:grid;grid-template-rows:repeat(7,minmax(0,1fr));grid-template-columns:repeat(18,minmax(0,1fr));grid-auto-flow:column;gap:3px}\n.acid-token-cell{display:block;width:100%;aspect-ratio:1;padding:0;margin:0;border:1px solid color-mix(in srgb,var(--acid-sidebar-fore) 10%,transparent);border-radius:2px;background:color-mix(in srgb,var(--acid-sidebar-fore) 12%,var(--acid-sidebar-bg));cursor:pointer;box-sizing:border-box;position:relative;min-height:0;min-width:0;transition:background-color .18s}\n.acid-token-activity [data-token-level=\"1\"]{background:var(--acid-token-color-1);border-color:var(--acid-sidebar-rule)}\n.acid-token-activity [data-token-level=\"2\"]{background:var(--acid-token-color-2)}\n.acid-token-activity [data-token-level=\"3\"]{background:var(--acid-token-color-3)}\n.acid-token-activity [data-token-level=\"4\"]{background:var(--acid-token-color-4)}\n.acid-token-cell[data-token-today=true]{outline:1px solid var(--acid-sidebar-fore);outline-offset:1px;z-index:1}\n.acid-token-cell[data-token-future=true]{visibility:hidden;cursor:default}\n.acid-token-cell:focus-visible,.acid-token-config:focus-visible,.acid-token-rail-button:focus-visible,.acid-token-toggle:focus-visible{outline:2px solid var(--acid-sidebar-fore);outline-offset:2px;z-index:2}\n.acid-token-cell:hover{box-shadow:0 0 0 1px var(--acid-sidebar-fore);z-index:2}\n.acid-token-legend{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-top:7px;min-height:12px;font:8px/1.3 var(--dsw-font-family)}\n.acid-token-legend>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.75}\n.acid-token-scale{display:flex;align-items:center;gap:3px;white-space:nowrap}.acid-token-scale i{width:8px;height:8px;border:1px solid var(--acid-sidebar-rule);border-radius:1px;box-sizing:border-box}\n.acid-token-tooltip{position:absolute;left:0;bottom:calc(100% - 12px);min-width:190px;max-width:100%;padding:9px 10px;box-sizing:border-box;border:1px solid var(--acid-sidebar-rule);background:var(--acid-sidebar-bg);color:var(--acid-sidebar-fore);box-shadow:3px 3px 0 color-mix(in srgb,var(--acid-sidebar-fore) 20%,transparent);z-index:12;pointer-events:none;display:flex;flex-direction:column;gap:4px;font:10px/1.4 var(--dsw-font-family)}\n.acid-token-tooltip strong,.acid-token-tooltip b{font-family:var(--acid-mono)}\n.acid-token-rail{margin:6px 0}.acid-token-rail-button{width:100%;display:flex;align-items:center;flex-direction:column;gap:3px;background:transparent;color:inherit;border:0;padding:5px 0;cursor:pointer}.acid-token-rail-button>span{width:12px;height:12px;border:1px solid var(--acid-sidebar-rule);border-radius:2px;background:color-mix(in srgb,var(--acid-sidebar-fore) 15%,transparent)}.acid-token-rail-button small{font:8px var(--acid-mono)}\n.acid-token-settings{margin-top:18px;padding-top:14px;border-top:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}\n.acid-token-settings h3{margin:0 0 6px;font:14px/1.4 var(--dsw-font-family)}.acid-token-settings p{font:12px/1.6 var(--dsw-font-family);margin:6px 0 12px;color:var(--dsw-alias-label-secondary)}\n.acid-token-thresholds{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.acid-token-thresholds label{display:block;margin-bottom:5px;font:12px/1.3 var(--dsw-font-family)}\n.acid-token-thresholds input{width:100%;min-width:0;box-sizing:border-box;padding:9px 7px;border:1px solid var(--dsw-alias-border-l2);border-radius:2px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:13px/1.4 var(--acid-mono)}\n.acid-token-thresholds input[aria-invalid=true]{border-color:var(--dsw-alias-state-error-primary)}\n.acid-token-settings-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.acid-token-settings-actions button{padding:7px 10px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);font:12px/1.4 var(--dsw-font-family);cursor:pointer}.acid-token-settings-actions button:disabled{opacity:.4;cursor:default}\n.acid-token-dialog{width:min(540px,calc(100vw - 24px))}.acid-token-dialog .acid-token-settings{margin-top:0;padding-top:0;border-top:0}.acid-token-dialog .acid-token-settings h3{display:none}\n@media(max-width:450px){.acid-token-thresholds{grid-template-columns:1fr}.acid-token-tooltip{min-width:0;width:100%}}\n@media(max-height:650px){.acid-token-activity{margin:5px 0}.acid-token-heading{margin-bottom:3px}.acid-token-legend{margin-top:4px}}\n@media(prefers-reduced-motion:reduce){.acid-token-cell,.acid-token-chevron{transition:none}}\n\n/* MARATHON // SECRET TERMINAL PROTOCOL. One fixed, pointer-transparent stage with its own colours;\n   it never reads or writes the skin's --dsw tokens, so day/night readability is unaffected. */\n.mx-stage{--mx-bg:#020905;--mx-ink:#5CFF94;--mx-hot:#D6FFE3;--mx-dim:#1E6B3D;--mx-alert:#FF3B4E;--mx-safe:0px;--mx-h:calc(100vh - var(--mx-safe));position:fixed;inset:0;z-index:2400;pointer-events:none;overflow:hidden;color:var(--mx-ink);font:500 13px/1.45 var(--acid-mono,'Cascadia Code',Consolas,monospace);letter-spacing:.04em;isolation:isolate;-webkit-font-smoothing:antialiased}\n.mx-stage *,.mx-stage *::before,.mx-stage *::after{box-sizing:border-box}\n.mx-stage svg{overflow:visible}\n.mx-stage[data-mx-tone=red]{--mx-bg:#0C0203;--mx-ink:#FF3B4E;--mx-hot:#FFD7DB;--mx-dim:#6E1019}\n.mx-stage[data-mx-tone=blue]{--mx-bg:#061A26;--mx-ink:#3FD6F2;--mx-hot:#F3FAFC;--mx-dim:#1C5A73}\n.mx-stage[data-mx-tone=mono]{--mx-bg:#000;--mx-ink:#F2F2EE;--mx-hot:#FFF;--mx-dim:#6B6B66}\n.mx-stage[data-mx-tone=split]{--mx-bg:#05060A;--mx-ink:#F4F4F8;--mx-hot:#FFF;--mx-dim:#3B3F55}\n.mx-stage[data-mx-tone=nav]{--mx-bg:#02060F;--mx-ink:#8FC8FF;--mx-hot:#FFD36B;--mx-dim:#24456E}\n.mx-stage[data-mx-tone=violet]{--mx-bg:#07030F;--mx-ink:#C08BFF;--mx-hot:#E7FF6B;--mx-dim:#4A2C78}\n.mx-stage[data-mx-tone=ice]{--mx-bg:#041019;--mx-ink:#9FE8FF;--mx-hot:#F2FCFF;--mx-dim:#2D6A85}\n.mx-stage[data-mx-tone=toy]{--mx-bg:#0E1206;--mx-ink:#FFD21F;--mx-hot:#FFF6C2;--mx-dim:#6B5A10}\n.mx-stage[data-mx-tone=gold]{--mx-bg:#050402;--mx-ink:#FFC53D;--mx-hot:#FFF1C9;--mx-dim:#4D3A10}\n.mx-stage[data-mx-tone=bone]{--mx-bg:#0B0A08;--mx-ink:#EFE9DC;--mx-hot:#FF5A1F;--mx-dim:#5E5A50}\n.mx-stage[data-mx-tone=agit]{--mx-bg:#0A0606;--mx-ink:#F3EEE6;--mx-hot:#E8202A;--mx-dim:#4A1416}\n.mx-stage[data-mx-tone=corp]{--mx-bg:#15140F;--mx-ink:#22221D;--mx-hot:#F2C200;--mx-dim:#8A877C}\n.mx-stage[data-mx-tone=ancient]{--mx-bg:#020A0A;--mx-ink:#4FE3C1;--mx-hot:#E2C26A;--mx-dim:#1D5C52}\n.mx-stage[data-mx-tone=void]{--mx-bg:#000;--mx-ink:#FF4FB4;--mx-hot:#C7FF4F;--mx-dim:#3A1030}\n.mx-stage[data-mx-tone=null]{--mx-bg:#030405;--mx-ink:#D8DEE3;--mx-hot:#FF4D4D;--mx-dim:#4B535A}\n.mx-veil{position:absolute;left:0;right:0;top:0;bottom:var(--mx-safe);background:var(--mx-bg);opacity:0}\n.mx-stage[data-mx-rail] .mx-veil{-webkit-mask:linear-gradient(90deg,rgba(0,0,0,.4) 0 var(--mx-rail),#000 calc(var(--mx-rail) + 28px));mask:linear-gradient(90deg,rgba(0,0,0,.4) 0 var(--mx-rail),#000 calc(var(--mx-rail) + 28px))}\n.mx-veil::after{content:'';position:absolute;left:0;right:0;top:100%;height:28px;background:linear-gradient(var(--mx-bg),transparent)}\n.mx-scene{position:absolute;left:0;right:0;top:0;bottom:var(--mx-safe);display:grid;place-items:center;padding:24px 16px;overflow:hidden}\n.mx-stage[data-mx-seq] .mx-scene{padding-top:68px}\n.mx-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n.mx-stage .mx-skip{all:unset;box-sizing:border-box;position:absolute;right:16px;bottom:calc(var(--mx-safe) + 12px);display:flex;gap:8px;align-items:center;padding:5px 10px 7px;border:1px solid currentColor;border-radius:0;background:var(--mx-bg);color:var(--mx-ink);font:600 10px/1 var(--acid-mono,monospace);letter-spacing:.14em;cursor:pointer;pointer-events:auto;opacity:0;overflow:hidden}\n.mx-skip span{padding:2px 4px;background:var(--mx-ink);color:var(--mx-bg)}\n.mx-skip i{position:absolute;left:0;right:0;bottom:0;height:2px;background:currentColor;transform-origin:left}\n.mx-skip:focus-visible{outline:2px solid var(--mx-hot);outline-offset:2px}\n/* Scene layer: viewport coordinates, clipped above the composer when that scope is chosen. Every\n   scene is grown from its own background; nothing below is shared beyond these few tools.\n   No keyframes here: motion is WAAPI on the show's timeline, so skip and reduced motion stop it. */\n.mx-layer{position:absolute;left:0;right:0;top:0;bottom:var(--mx-safe);overflow:hidden}\n.mx-layer>*{position:absolute}\n.mx-ch{display:inline-block;font-style:normal;white-space:pre}\n.mx-ch[data-cipher],.mx-ch[data-taken]{font-family:'Acid Cipher',monospace!important;opacity:.7}\n.mx-ch[data-taken]{opacity:1;color:#B98BFF!important}\n.mx-blur{inset:0;backdrop-filter:blur(0);background:rgba(11,12,13,0);transition:backdrop-filter .25s steps(4,end),background .25s steps(4,end)}\n.mx-blur[data-on]{backdrop-filter:blur(var(--mx-blur,10px));background:rgba(11,12,13,var(--mx-dim,.45))}\n.mx-canvas{display:block}\n.mx-voice{width:min(420px,60vw);background:#0B0C0D;border:2px solid var(--mx-c);font:700 13px/1.6 var(--acid-mono,monospace);color:var(--mx-c);letter-spacing:.06em}\n.mx-voice header{display:flex;justify-content:space-between;padding:6px 10px;background:var(--mx-c);color:var(--mx-c-ink,#0B0C0D);font-size:10px;letter-spacing:.18em}\n.mx-voice>div{padding:10px 12px;min-height:7em}.mx-voice p{margin:0;white-space:nowrap}\n\n/* DURANDAL */\n.mx-dd-stage{left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr)}\n.mx-dd-col{position:relative;overflow:hidden}\n.mx-dd-leaf{position:absolute;left:0;right:0;height:50.5%;background:#141516;border-left:1px solid #2C2E2F;border-right:1px solid #0B0C0D;overflow:hidden}\n.mx-dd-leaf::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(135deg,#ffffff06 0 1px,transparent 1px 8px),radial-gradient(circle,#ffffff1c 1.2px,transparent 1.7px) 12px 12px/40px 40px}\n.mx-dd-leaf.top{top:0;transform:translateY(-101%)}.mx-dd-leaf.bottom{bottom:0;transform:translateY(101%)}\n.mx-dd-hazard{position:absolute;left:0;right:0;height:16px;background:repeating-linear-gradient(135deg,var(--mx-c,#C6F500) 0 12px,#0B0C0D 12px 24px)}\n.mx-dd-leaf.top .mx-dd-hazard{bottom:0}.mx-dd-leaf.bottom .mx-dd-hazard{top:0}\n.mx-dd-id{position:absolute;left:18px;bottom:30px;font:900 clamp(44px,6.4vw,96px)/.85 var(--acid-display,sans-serif);color:#26282A;letter-spacing:-.02em;text-shadow:1px 1px 0 #3A3D3D}\n.mx-dd-plate{position:absolute;left:18px;top:30px;font:700 9px/1.4 var(--acid-mono,monospace);letter-spacing:.16em;color:#6A6E6C}\n.mx-dd-led{position:absolute;right:18px;width:12px;height:12px;background:#FF2D3A;box-shadow:0 0 0 3px #0B0C0D,0 0 0 4px #3A3D3D}\n.mx-dd-leaf.top .mx-dd-led{bottom:30px}.mx-dd-leaf.bottom .mx-dd-led{top:30px}\n.mx-dd-col[data-open] .mx-dd-led{background:var(--mx-c,#C6F500)}\n.mx-dd-spark{position:absolute;left:0;right:0;top:50%;height:2px;background:#fff;box-shadow:0 0 0 2px var(--mx-c,#C6F500);opacity:0}\n.mx-dd-lock{border:1px dashed var(--mx-c,#C6F500)}\n.mx-dd-lock i{position:absolute;right:2px;top:2px;padding:1px 3px;background:var(--mx-c,#C6F500);color:#0B0C0D;font:700 7px/1.1 var(--acid-mono,monospace);font-style:normal;letter-spacing:.1em}\n.mx-dd-voice{left:50%;top:56%;width:min(760px,78vw);translate:-50% -50%;box-shadow:10px 10px 0 rgba(0,0,0,.55);font-size:clamp(15px,1.7vw,21px);font-weight:600}\n.mx-dd-voice>div{padding:16px 22px 18px;min-height:8.5em}\n.mx-dd-free{left:0;right:0;top:54%;translate:0 -50%;text-align:center;font:900 clamp(64px,12vw,176px)/1 var(--acid-display,sans-serif);color:var(--mx-c,#C6F500);letter-spacing:-.01em;text-shadow:8px 8px 0 #0B0C0D}\n\n/* TYCHO */\n.mx-ty-box{overflow:hidden;background:#0B0C0D;background-image:linear-gradient(var(--mx-c) 1px,transparent 1px),linear-gradient(90deg,var(--mx-c) 1px,transparent 1px);background-size:var(--mx-tw) var(--mx-th)}\n.mx-ty-tile{position:absolute;overflow:hidden;box-shadow:0 0 0 1px rgba(255,45,58,.55),6px 6px 0 rgba(0,0,0,.6)}\n.mx-ty-box[data-stitch] .mx-ty-tile{outline:2px dashed var(--mx-c);outline-offset:-1px}\n.mx-ty-voice{bottom:24px;left:24px;z-index:2}\n\n/* LEELA */\n.mx-le-grid{opacity:0;transition:opacity .4s steps(4,end);background:linear-gradient(90deg,transparent calc(8.333% - 1px),rgba(43,155,255,.22) calc(8.333% - 1px),rgba(43,155,255,.22) 8.333%,transparent 8.333%) 0 0/8.333% 100%,linear-gradient(rgba(43,155,255,.09) 1px,transparent 1px) 0 0/100% 8px}\n.mx-le-grid[data-on]{opacity:1}\n.mx-le-callout{border:1px dashed var(--mx-c)}\n.mx-le-callout b{position:absolute;left:-1px;top:-18px;padding:2px 6px;background:#0B0C0D;border:1px solid var(--mx-c);font:700 9px/1.2 var(--acid-mono,monospace);color:var(--mx-c);letter-spacing:.08em;white-space:nowrap}\n.mx-le-callout[data-ok]{border-style:solid;background:rgba(43,155,255,.07)}.mx-le-callout[data-ok] b{background:var(--mx-c);color:#0B0C0D}\n.mx-le-panel{width:300px;background:#0B0C0D;border:1px solid var(--mx-c);font:600 11px/1.5 var(--acid-mono,monospace);color:#C9CCC9;clip-path:inset(0 0 100% 0);transition:clip-path .3s steps(6,end)}\n.mx-le-panel[data-on]{clip-path:inset(0)}\n.mx-le-panel header{display:flex;justify-content:space-between;padding:8px 12px;background:var(--mx-c);color:#0B0C0D;font:700 10px/1 var(--acid-mono,monospace);letter-spacing:.16em}\n.mx-le-panel ol{list-style:none;margin:0;padding:10px 12px;display:grid;gap:4px}\n.mx-le-panel li{display:flex;justify-content:space-between;letter-spacing:.1em}\n.mx-le-panel li b{color:#5A5E5D}.mx-le-panel li[data-ok] b{color:var(--mx-c)}\n.mx-le-panel svg{display:block;width:100%;height:34px;border-top:1px solid #2C2E2F}\n.mx-le-panel path{fill:none;stroke:var(--mx-c);stroke-width:2;stroke-dasharray:400;stroke-dashoffset:400}\n.mx-le-panel p{margin:0;padding:8px 12px 12px;min-height:3em;color:var(--mx-c);font:500 12px/1.5 var(--acid-mono,monospace)}\n\n/* THOTH */\n.mx-th-stone{inset:0;opacity:0;transition:opacity 1s steps(6,end);mix-blend-mode:overlay;background:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.1 -.1'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}\n.mx-th-stone[data-on]{opacity:.85}\n.mx-th-fulcrum{left:50%;bottom:-80px;width:140px;translate:-50% 0;transition:bottom .5s steps(6,end)}\n.mx-th-fulcrum[data-on]{bottom:0}\n.mx-th-fulcrum svg{display:block;width:100%}\n.mx-th-fulcrum path{fill:#6E6F6B;stroke:#2A2B2A;stroke-width:2}.mx-th-fulcrum path.in{fill:#5C5D59;stroke:#8A8B86;stroke-width:1}\n.mx-th-carve{left:50%;top:46%;translate:-50% -50%;text-align:center;opacity:0;transition:opacity .5s steps(5,end)}\n.mx-th-carve[data-on]{opacity:1}\n.mx-th-carve b{display:block;font:900 clamp(56px,9vw,128px)/1 var(--acid-display,sans-serif);color:#8E8F8A;text-shadow:-2px -2px 0 rgba(0,0,0,.75),2px 2px 0 rgba(255,255,255,.22)}\n.mx-th-carve p{margin:14px 0 6px;font:900 clamp(22px,3vw,40px)/1 var(--acid-display,sans-serif);letter-spacing:.24em;color:#A7A8A3;text-shadow:-1px -1px 0 rgba(0,0,0,.8),1px 1px 0 rgba(255,255,255,.2)}\n.mx-th-carve small{font:600 13px/1.4 var(--acid-mono,monospace);color:#8E8F8A;letter-spacing:.1em}\n\n/* RAMPANCY */\n.mx-ra-stage{bottom:28px;font:500 22px/1 var(--acid-mono,monospace);color:#8C908E;white-space:nowrap}\n.mx-ra-stage[data-kind=anger]{font:900 64px/1 var(--acid-display,sans-serif);color:#FF2D3A;text-shadow:5px 5px 0 #0B0C0D}\n.mx-ra-stage[data-kind=jeal]{font:italic 600 28px/1 var(--acid-mono,monospace);color:var(--mx-c);text-decoration:underline wavy var(--mx-c) 2px;text-underline-offset:8px}\n.mx-ra-strips{background:#200008}\n.mx-ra-strip{position:absolute;left:0;right:0;overflow:hidden;border-bottom:1px solid rgba(255,45,58,.5)}\n.mx-ra-flash{inset:0;background:#FF2D3A;opacity:0}\n.mx-ra-fly{font:900 18px/1 var(--acid-display,sans-serif);white-space:nowrap;text-transform:uppercase;text-shadow:3px 3px 0 #0B0C0D}\n.mx-ra-head{text-align:center;font:900 clamp(28px,4vw,56px)/1.1 var(--acid-display,sans-serif);color:#fff;text-transform:uppercase;text-shadow:5px 5px 0 #0B0C0D}\n.mx-ra-clamp i{position:absolute;top:-8px;bottom:-8px;width:34px;border:6px solid var(--mx-c)}\n.mx-ra-clamp i.l{left:-4px;border-right:0}.mx-ra-clamp i.r{right:-4px;border-left:0}\n.mx-ra-clamp b{position:absolute;left:50%;bottom:24px;translate:-50% 0;padding:6px 12px;background:var(--mx-c);color:#0B0C0D;font:700 12px/1 var(--acid-mono,monospace);letter-spacing:.2em}\n\n/* TAU CETI */\n.mx-tc{background:#050607;overflow:hidden;font:700 11px/1.6 var(--acid-mono,monospace);letter-spacing:.14em;color:#B9BCB9}\n.mx-tc canvas{position:absolute;inset:0;width:100%;height:100%}\n.mx-tc-tl{position:absolute;left:24px;top:20px;display:grid;gap:2px}.mx-tc-tl b{color:var(--mx-c)}\n.mx-tc-burn{position:absolute;right:24px;top:22px;width:220px;display:grid;gap:6px;text-align:right}\n.mx-tc-burn i{display:block;height:6px;border:1px solid #3A3D3D}.mx-tc-burn b{display:block;height:100%;width:0;background:var(--mx-c)}\n.mx-tc-title{position:absolute;left:28px;top:30%}\n.mx-tc-title h2{margin:0;font:900 clamp(40px,6.6vw,96px)/.9 var(--acid-display,sans-serif);color:#fff;text-shadow:5px 5px 0 #050607}\n.mx-tc-title p{margin:10px 0 0;color:var(--mx-c)}\n.mx-tc-stamp{position:absolute;right:28px;top:30%;padding:8px 14px 6px;font:900 24px/1 var(--acid-display,sans-serif);background:var(--mx-c);color:#050607;clip-path:inset(0 100% 0 0)}\n\n/* PFHOR */\n.mx-pf-ghost{margin:0;overflow:visible;box-sizing:border-box}\n.mx-pf-vines{inset:0}\n.mx-pf-vines svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#9B4DFF;stroke-linecap:round}\n.mx-pf-leaf{position:absolute;translate:-50% -50%;font:16px/1 'Acid Cipher',monospace;color:#D9BFFF;opacity:0}\n.mx-pf-emblem{left:50%;top:48%;translate:-50% -50%;text-align:center;opacity:0;scale:1.6;transition:opacity .2s steps(3,end),scale .2s steps(3,end)}\n.mx-pf-emblem[data-on]{opacity:1;scale:1}\n.mx-pf-emblem svg{width:min(240px,30vw);fill:#9B4DFF}\n.mx-pf-emblem svg .ring{fill:none;stroke:#9B4DFF;stroke-width:4}\n.mx-pf-emblem p{margin:14px 0 4px;font:900 clamp(22px,3.2vw,40px)/1 var(--acid-display,sans-serif);color:#fff;letter-spacing:.06em}\n.mx-pf-emblem p[data-cipher]{font-family:'Acid Cipher',monospace;color:#B98BFF}\n.mx-pf-emblem small{font:600 12px/1.4 var(--acid-mono,monospace);color:#B98BFF;letter-spacing:.1em}\n\n/* CRYO ARCHIVE */\n.mx-cr-frost{inset:0;backdrop-filter:blur(3px) saturate(.5) brightness(1.08);background:rgba(200,235,255,.16);-webkit-mask:radial-gradient(circle at 50% 50%,transparent var(--mx-r,100%),#000 calc(var(--mx-r,100%) + 18%));mask:radial-gradient(circle at 50% 50%,transparent var(--mx-r,100%),#000 calc(var(--mx-r,100%) + 18%))}\n.mx-cr-panel{left:50%;top:50%;translate:-50% -50%;width:min(400px,80vw);background:rgba(8,14,18,.92);border:1px solid var(--mx-c);color:#DDF6FF;font:600 11px/1.5 var(--acid-mono,monospace);letter-spacing:.1em;clip-path:inset(50% 0 50% 0);transition:clip-path .3s steps(6,end)}\n.mx-cr-panel[data-on]{clip-path:inset(0)}\n.mx-cr-panel header{display:flex;justify-content:space-between;padding:8px 12px;background:var(--mx-c);color:#081016;font:700 10px/1 var(--acid-mono,monospace);letter-spacing:.16em}\n.mx-cr-temp{margin:14px 16px 0;font:900 64px/.9 var(--acid-display,sans-serif);color:var(--mx-c)}\n.mx-cr-panel>small{display:block;margin:4px 16px 10px;color:#8FB7C6}\n.mx-cr-clear{display:flex;justify-content:space-between;align-items:baseline;margin:0 16px;padding-top:8px;border-top:1px solid #23414D}\n.mx-cr-clear b{font:900 26px/1 var(--acid-display,sans-serif);color:#fff}\n.mx-cr-vaults{list-style:none;display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 16px;padding:0}\n.mx-cr-vaults li{padding:6px 0;text-align:center;border:1px solid #23414D;color:#4D7280}\n.mx-cr-vaults li[data-open]{background:var(--mx-c);border-color:var(--mx-c);color:#081016}\n.mx-cr-vaults li:last-child[data-open]{background:#fff}\n.mx-cr-panel p{margin:0;padding:6px 16px 14px;min-height:2.4em;color:var(--mx-c);font-size:12px;letter-spacing:.04em}\n\n/* FROG BLAST */\n.mx-fr-frog{left:0;top:0;width:48px;height:40px}\n.mx-fr-frog>svg,.mx-fr-peek>svg{display:block;width:100%;height:100%;transform-origin:50% 100%}\n.mx-fr-bubble{position:absolute;left:70%;bottom:100%;padding:3px 7px;background:#ECECE8;color:#0B0C0D;font:700 11px/1.2 var(--acid-mono,monospace);white-space:nowrap}\n.mx-fr-bubble:empty{display:none}\n.mx-fr-vent{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;padding:4px;background:#1B1C1E;border:2px solid #FFE600}\n.mx-fr-vent i{background:repeating-linear-gradient(#0B0C0D 0 3px,#5A5E5D 3px 5px)}\n.mx-fr-vent span{position:absolute;left:0;top:100%;margin-top:3px;padding:2px 5px;background:#FFE600;color:#0B0C0D;font:700 8px/1 var(--acid-mono,monospace);letter-spacing:.14em}\n.mx-fr-warn{left:0;right:0;padding:6px 0;text-align:center;background:repeating-linear-gradient(135deg,#FFE600 0 14px,#0B0C0D 14px 28px)}\n.mx-fr-warn b{padding:3px 10px;background:#0B0C0D;color:#FFE600;font:700 12px/1 var(--acid-mono,monospace);letter-spacing:.2em}\n.mx-fr-burst{width:300px;height:300px;display:grid;place-items:center}\n.mx-fr-burst svg{position:absolute;inset:0;width:100%;height:100%;fill:#FFE600;stroke:#0B0C0D;stroke-width:5}\n.mx-fr-burst b{position:relative;font:900 44px/1 var(--acid-display,sans-serif);color:#0B0C0D;text-shadow:3px 3px 0 #00F5A0;rotate:-8deg}\n.mx-fr-peek{left:50%;bottom:0;width:72px;height:60px;transform:translate(-50%,100%)}\n\n/* 777 */\n.mx-sv-reels{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}\n.mx-sv-reel{position:relative;overflow:hidden;background:#0B0C0D;box-shadow:inset 0 0 0 2px var(--mx-c)}\n.mx-sv-reel[data-lock]{box-shadow:inset 0 0 0 2px var(--mx-c),0 0 0 2px var(--mx-c)}\n.mx-sv-reel b{display:grid;place-items:center;font-family:var(--acid-display,sans-serif);font-weight:900;line-height:1;color:var(--mx-c)}\n.mx-sv-jack{left:50%;top:50%;text-align:center;transform:translate(-50%,-50%)}\n.mx-sv-jack b{display:block;white-space:nowrap;font:900 clamp(72px,13vw,190px)/1 var(--acid-display,sans-serif);color:var(--mx-c);text-shadow:8px 8px 0 #0B0C0D}\n.mx-sv-jack small{font:700 13px/1.4 var(--acid-mono,monospace);letter-spacing:.24em;color:#fff}\n\n/* VIDMASTER */\n.mx-vm-crt{inset:0;opacity:0;transition:opacity .2s steps(3,end);background:repeating-linear-gradient(rgba(0,0,0,.28) 0 1px,transparent 1px 3px),radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.55));z-index:3}\n.mx-vm-crt[data-on]{opacity:1}\n.mx-vm-card{left:50%;top:50%;translate:-50% -50%;width:min(560px,86vw);padding:18px 24px 20px;background:#141210;border:3px double #E8DCC0;color:#E8DCC0;font:700 14px/1.5 var(--acid-mono,monospace);letter-spacing:.08em;clip-path:inset(50% 0 50% 0);transition:clip-path .25s steps(5,end);z-index:2}\n.mx-vm-card[data-on]{clip-path:inset(0)}\n.mx-vm-card header{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:10px;border-bottom:2px solid #E8DCC0;font-size:11px;letter-spacing:.18em}\n.mx-vm-card header b{font:900 34px/1 var(--acid-display,sans-serif);color:#fff}\n.mx-vm-card ul{list-style:none;margin:12px 0;padding:0;display:grid;gap:4px}\n.mx-vm-card ul li{display:flex;align-items:baseline;gap:8px;visibility:hidden}\n.mx-vm-card ul li[data-on]{visibility:visible}\n.mx-vm-card ul li i{flex:1;border-bottom:2px dotted #6A6050;translate:0 -4px}\n.mx-vm-card ul li b{color:#fff}\n.mx-vm-rank{display:flex;align-items:center;gap:14px;margin:10px 0;visibility:hidden}\n.mx-vm-rank[data-on]{visibility:visible}\n.mx-vm-rank small{font-size:10px;letter-spacing:.24em}\n.mx-vm-rank b{padding:6px 14px 4px;background:#C8102E;color:#fff;font:900 34px/1 var(--acid-display,sans-serif);letter-spacing:.04em;rotate:-4deg;box-shadow:5px 5px 0 #000}\n.mx-vm-card ol{list-style:none;margin:10px 0 0;padding:10px 0 0;border-top:1px solid #6A6050;display:grid;gap:2px;font-size:12px;visibility:hidden}\n.mx-vm-card ol[data-on]{visibility:visible}\n.mx-vm-card ol li{display:grid;grid-template-columns:28px 60px 1fr;gap:8px}\n.mx-vm-card ol li em{font-style:normal;text-align:right}\n.mx-vm-card ol li[data-me]{color:#0B0C0D;background:#E8DCC0}\n.mx-vm-card footer{position:absolute;right:18px;bottom:16px;padding:6px 12px;border:3px solid #E8DCC0;font:900 22px/1 var(--acid-display,sans-serif);letter-spacing:.12em;rotate:8deg;opacity:0}\n.mx-vm-card footer[data-on]{opacity:1}\n\n/* MIDA */\n.mx-mi-poster{padding:18px 18px 22px;box-shadow:6px 8px 0 rgba(0,0,0,.45);font:900 18px/1.05 var(--acid-display,sans-serif);text-transform:uppercase}\n.mx-mi-poster p{margin:0}\n.mx-mi-poster[data-kind=a]{background:#FF6A1A;color:#0B0C0D}.mx-mi-poster[data-kind=a] b{display:block;font-size:clamp(48px,6vw,88px);line-height:.85;letter-spacing:-.02em}\n.mx-mi-poster[data-kind=b]{background:#0B0C0D;color:#FF6A1A;border:3px solid #FF6A1A}.mx-mi-poster[data-kind=b] small{display:block;margin-top:8px;font:700 10px/1 var(--acid-mono,monospace);letter-spacing:.2em;color:#ECECE8}\n.mx-mi-dot{display:block;width:70%;aspect-ratio:1;margin:0 auto 10px;border-radius:50%;background:radial-gradient(circle,#FF6A1A 1.6px,transparent 2px) 0 0/7px 7px}\n.mx-mi-poster[data-kind=c]{background:#E9E3D6;color:#0B0C0D;border-left:14px solid #FF6A1A}.mx-mi-poster[data-kind=c] small{display:block;margin-top:10px;font:700 11px/1 var(--acid-mono,monospace)}\n.mx-mi-poster[data-kind=d]{background:#FF6A1A radial-gradient(circle,rgba(0,0,0,.25) 1px,transparent 1.5px) 0 0/6px 6px;color:#0B0C0D}.mx-mi-poster[data-kind=d] b{display:block;font-size:56px;line-height:1}.mx-mi-poster[data-kind=d] s{text-decoration-thickness:4px}\n.mx-mi-tape{position:absolute;left:50%;top:-6px;width:70px;height:18px;translate:-50% 0;rotate:-3deg;background:rgba(236,236,232,.55)}\n.mx-mi-acro{padding:24px 30px 26px;background:#E9E3D6;color:#0B0C0D;border:4px solid #FF6A1A;box-shadow:10px 10px 0 rgba(0,0,0,.55);transform:translate(-50%,-50%) rotate(-1.5deg)}\n.mx-mi-acro ol{list-style:none;margin:0;padding:0;display:grid;gap:2px}\n.mx-mi-acro li{display:flex;align-items:baseline;gap:4px;font:900 clamp(30px,4.2vw,58px)/1 var(--acid-display,sans-serif)}\n.mx-mi-acro li b{color:#FF6A1A}.mx-mi-acro li span{font-size:.62em}\n.mx-mi-acro p{margin:12px 0 0;min-height:1.4em;font:700 12px/1.4 var(--acid-mono,monospace);letter-spacing:.14em;color:#B33F00}\n.mx-mi-fuse{height:3px}\n.mx-mi-fuse i{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#ECECE8 0 6px,transparent 6px 9px);transform-origin:right}\n.mx-mi-fuse b{position:absolute;top:50%;width:10px;height:10px;translate:-50% -50%;background:#FF6A1A;box-shadow:0 0 0 3px #FFE600}\n.mx-mi-pop{font:900 34px/1 var(--acid-display,sans-serif);color:#FF6A1A;text-shadow:3px 3px 0 #0B0C0D}\n.mx-mi-spray{display:grid;place-items:center;font:900 clamp(40px,6vw,84px)/1 var(--acid-display,sans-serif);letter-spacing:.06em;color:#FF6A1A;text-shadow:0 0 6px rgba(255,106,26,.8),0 0 2px #FF6A1A;rotate:-4deg}\n\n/* TRAXUS */\n.mx-tx-laser{left:0;right:0;top:0;height:2px;background:#FFB000;box-shadow:0 0 0 1px rgba(255,176,0,.3),0 -24px 30px rgba(255,176,0,.15)}\n.mx-tx-tag{display:flex;align-items:center;gap:6px;padding:3px 6px;background:#FFB000;color:#0B0C0D;font:700 8px/1 var(--acid-mono,monospace);letter-spacing:.12em;box-shadow:2px 2px 0 rgba(0,0,0,.5)}\n.mx-tx-tag i{width:40px;height:10px;background:repeating-linear-gradient(90deg,#0B0C0D 0 1px,transparent 1px 3px,#0B0C0D 3px 5px,transparent 5px 6px)}\n.mx-tx-tag[data-leased]{background:#ECECE8}\n.mx-tx-ghost{border:2px solid #FFB000;background:rgba(255,176,0,.12);transform-origin:0 0}\n.mx-tx-man{right:24px;top:150px;width:min(380px,40vw);background:#F4F2EE;color:#16171A;font:500 11px/1.5 'Segoe UI',sans-serif;box-shadow:10px 10px 0 rgba(0,0,0,.5);clip-path:inset(0 0 0 100%);transition:clip-path .3s steps(6,end)}\n.mx-tx-man[data-on]{clip-path:inset(0)}\n.mx-tx-man header{display:flex;justify-content:space-between;align-items:baseline;padding:10px 14px;border-bottom:3px solid #FFB000}\n.mx-tx-man header b{font:900 20px/1 var(--acid-display,sans-serif);letter-spacing:.06em}\n.mx-tx-man header span{font:700 8px/1 var(--acid-mono,monospace);letter-spacing:.14em;color:#6A6E6C}\n.mx-tx-man ol{list-style:none;margin:0;padding:8px 14px;display:grid;gap:3px;min-height:9em}\n.mx-tx-man li{display:grid;grid-template-columns:86px 1fr auto;gap:8px;font:600 10px/1.4 var(--acid-mono,monospace)}\n.mx-tx-man li span{color:#9A7300}.mx-tx-man li em{font-style:normal}\n.mx-tx-prog{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;padding:6px 14px;border-top:1px solid #D7D3CB;font:700 9px/1 var(--acid-mono,monospace);letter-spacing:.12em}\n.mx-tx-prog i{height:6px;background:#D7D3CB}.mx-tx-prog b{display:block;height:100%;width:0;background:#FFB000}.mx-tx-prog em{font-style:normal}\n.mx-tx-man footer{padding:8px 14px 12px;font:600 10px/1.5 var(--acid-mono,monospace)}\n.mx-tx-man footer p{margin:0}\n.mx-tx-stamp{display:inline-block;margin-top:8px;padding:5px 8px;border:2px solid #C8102E;color:#C8102E;font:900 12px/1 var(--acid-display,sans-serif);letter-spacing:.06em;rotate:-3deg}\n\n/* JJARO */\n.mx-jj svg{position:absolute;left:50%;top:50%;width:min(92%,640px);aspect-ratio:1;translate:-50% -50%;overflow:visible}\n.mx-jj-lines path{fill:none;stroke:#D9B26A;stroke-width:1.2;opacity:.75}\n.mx-jj-ring{transform-box:fill-box;transform-origin:50% 50%;opacity:0}\n.mx-jj-ring circle{fill:none;stroke:#D9B26A}\n.mx-jj-glyphs{transform-box:view-box;transform-origin:50% 50%;opacity:0}\n.mx-jj-glyphs path{fill:none}\n.mx-jj-glyphs text{font:13px 'Acid Cipher',monospace;fill:#D9B26A;letter-spacing:.3em}\n.mx-jj-glow{fill:#FFF3D6;opacity:0;transition:opacity .3s steps(3,end)}\n.mx-jj[data-open] .mx-jj-glow{opacity:1}\n.mx-jj-half{fill:#D9B26A;stroke:#0B0C0D;stroke-width:1.5}\n.mx-jj-title{position:absolute;left:0;right:0;bottom:8%;text-align:center}\n.mx-jj-title h2{margin:0;font:900 clamp(40px,6vw,84px)/1 var(--acid-display,sans-serif);color:#FFF3D6;letter-spacing:.2em;text-shadow:4px 4px 0 #0B0C0D}\n.mx-jj-title p{margin:8px 0 0;font:700 11px/1.4 var(--acid-mono,monospace);letter-spacing:.16em;color:#D9B26A}\n\n/* W'RKNCACNTER */\n.mx-wr-ghost{overflow:hidden;mix-blend-mode:screen;filter:hue-rotate(60deg) saturate(2)}\n.mx-wr-rewind{opacity:0;background:repeating-linear-gradient(transparent 0 26px,rgba(180,77,255,.35) 26px 29px,transparent 29px 60px)}\n.mx-wr-rewind[data-on]{opacity:1}\n.mx-wr-collapse{overflow:hidden;transform-origin:50% 50%}\n.mx-wr-note{font:500 clamp(16px,1.8vw,22px)/1.3 var(--acid-mono,monospace);color:#fff;text-shadow:2px 2px 0 #0B0C0D;white-space:nowrap}\n.mx-wr-tag{font:700 10px/1 var(--acid-mono,monospace);letter-spacing:.2em;color:var(--mx-c)}\n.mx-wr-dot{width:14px;height:14px;background:var(--mx-c);box-shadow:0 0 0 4px #0B0C0D,0 0 0 6px var(--mx-c)}\n\n/* NULL TRANSMISSION */\n.mx-nu-static{mix-blend-mode:screen}\n.mx-nu-dark{inset:0;background:rgba(0,0,0,0);transition:background .8s steps(8,end)}\n.mx-nu-dark[data-on]{background:rgba(0,0,0,.5)}\n.mx-nu-burst{inset:0;background:#ECECE8;opacity:0}\n.mx-nu-eye{left:0;top:0;width:40px;height:40px;opacity:0;transition:opacity .4s steps(4,end)}\n.mx-nu-eye[data-on]{opacity:1}.mx-nu-eye[data-blink]{opacity:0;transition:opacity .1s steps(1,end)}\n.mx-nu-eye i{position:absolute;width:10px;height:10px;border:0 solid #ECECE8}\n.mx-nu-eye .tl{left:0;top:0;border-width:2px 0 0 2px}.mx-nu-eye .tr{right:0;top:0;border-width:2px 2px 0 0}.mx-nu-eye .bl{left:0;bottom:0;border-width:0 0 2px 2px}.mx-nu-eye .br{right:0;bottom:0;border-width:0 2px 2px 0}\n.mx-nu-eye span{position:absolute;left:48px;top:12px;font:500 13px/1 var(--acid-mono,monospace);color:#ECECE8;white-space:nowrap;letter-spacing:.06em}\n.mx-nu-foot{bottom:24px;font:700 11px/1 var(--acid-mono,monospace);letter-spacing:.24em;color:#ECECE8}\n.mx-caret::after{content:'';display:inline-block;width:.55em;height:1em;margin-left:2px;vertical-align:-.12em;background:currentColor}\n/* Reduced motion: still card */\n.mx-card{display:grid;gap:6px;width:min(520px,92vw);padding:18px 20px;border:1px solid var(--mx-ink);border-left-width:8px;background:var(--mx-bg);color:var(--mx-ink);opacity:0}\n.mx-card small{margin-bottom:6px;font-size:10px;letter-spacing:.3em;color:var(--mx-dim)}.mx-card p{margin:0;font-size:13px}.mx-card .last{margin-top:8px;font:900 clamp(18px,3.4vw,28px)/1.1 var(--acid-display,'Arial Black',sans-serif);color:var(--mx-hot)}\n.mx-stage[data-mx-tone=corp] .mx-card{background:#E9E6DD}.mx-stage[data-mx-tone=corp] .mx-card .last{color:var(--mx-ink)}\n/* Settings section */\n.acid-mx-settings{display:grid;gap:12px;padding:16px 0;border-top:1px solid var(--dsw-alias-border-l2)}\n.acid-mx-head{display:flex;justify-content:space-between;gap:12px;align-items:baseline}.acid-mx-head strong{font-family:var(--acid-mono);letter-spacing:.12em}.acid-mx-head span{font-family:var(--acid-mono);font-size:12px;color:var(--dsw-alias-label-secondary)}\n.acid-mx-settings>p{margin:0;font-size:12px;color:var(--dsw-alias-label-secondary)}\n.acid-mx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px}\n.acid-mx-grid button{display:flex;gap:8px;align-items:center;min-width:0;padding:6px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:0;background:transparent;color:var(--dsw-alias-label-primary);font:500 11px/1.2 var(--acid-mono);letter-spacing:.06em;text-align:left;cursor:pointer}\n.acid-mx-grid button span{color:var(--dsw-alias-label-tertiary)}.acid-mx-grid button b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}\n.acid-mx-grid button:disabled{cursor:default;color:var(--dsw-alias-label-tertiary);border-style:dashed}\n.acid-mx-grid button:not(:disabled):hover{background:var(--dsw-alias-interactive-bg-hover)}\n.acid-mx-actions{display:flex;flex-wrap:wrap;gap:6px}\n.acid-mx-actions button{padding:6px 12px;border:1px solid var(--dsw-alias-border-l4);border-radius:0;background:transparent;color:var(--dsw-alias-label-primary);font:600 11px/1.2 var(--acid-mono);letter-spacing:.1em;cursor:pointer}\n.acid-mx-actions button[data-primary]{background:var(--acid-blue);border-color:var(--acid-blue);color:var(--acid-blue-fore)}\n.acid-mx-actions button:disabled{opacity:.45;cursor:default}\n\n/* Marathon chrome — what the game's own menus do, applied to the skin.\n   Active while <html data-acid-chrome=\"marathon\"> (set by client.js together with data-industrial-acid).\n   1. Graphite chrome; colour is a signal, not a surface. The workspace colour survives only as a\n      faint tint, a narrow band, its mark, one tag, and the strips themselves.\n   2. Empty space is filled, not blank: diagonal hatching where something could go, a faint\n      crosshair grid on open ground.\n   3. Selection is black/white inversion; status, counts and ordinals are small tags. */\n\nhtml[data-acid-chrome=marathon]{\n  --mf-ground:#141516;--mf-panel:#1B1C1E;--mf-raised:#242628;--mf-line:#2F3134;--mf-line-2:#3D4044;\n  --mf-text:#E9E9E4;--mf-muted:#8C8F8D;--mf-ink:#0B0C0D;--mf-paper:#ECECE8;\n  --mf-ws:var(--acid-ws-context,#C5FA31);--mf-ws-fore:var(--acid-ws-context-fore,#0B0C0D);\n  --mf-hatch:repeating-linear-gradient(-45deg,rgba(255,255,255,.05) 0 1px,transparent 1px 7px);\n  --mf-grid:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 23v11M22.5 28.5h11' stroke='%23ffffff' stroke-opacity='.09' stroke-width='1'/%3E%3C/svg%3E\");\n}\n\n/* ───────── 1 · graphite chrome, colour as signal ───────── */\n/* The HUD palette's slab becomes graphite; the workspace colour is put back only where it signals. */\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud]{--hud-slab:var(--mf-panel);--hud-ink:var(--mf-text);--hud-ground:#121314;background:var(--mf-panel)!important;border-bottom:1px solid var(--mf-line)!important}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-wordmark{border-right:1px solid var(--mf-line)}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-wordmark:after{display:none!important}\n/* Current workspace: a faint tint of its colour (like a faction card), a 4 px band, the mark in colour. */\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-context{background:color-mix(in oklab,var(--mf-ws) 10%,var(--mf-panel))!important;box-shadow:inset 4px 0 0 var(--mf-ws)!important;border-right:1px solid var(--mf-line)!important}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] :is(.workspace-counter,.acid-context-number,.workspace-glyph){color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-context-mark{color:var(--mf-ws)!important}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .workspace-counter{align-self:center!important;margin:0!important;position:relative;top:4px}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-context-path{color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-context :is(.acid-fx){color:var(--mf-text)}\n/* Accent text in the reading area goes quiet; a colour square carries the signal instead. */\n\n/* ───────── 2 · filled emptiness ───────── */\nhtml[data-acid-chrome=marathon] body,html[data-acid-chrome=marathon] .mP3x-q_frame{background-color:var(--mf-ground)!important}\nhtml[data-acid-chrome=marathon] .mP3x-q_centerCol{background-image:var(--mf-grid);background-position:-8px -8px}\n/* The side panel is an empty rack: hatching shows where strips could go. */\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol,html[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .wtg9ga_root{background-color:var(--mf-panel)!important;background-image:var(--mf-hatch)!important}\n/* Strips: only the current workspace is a full colour slab (the lit \"active alliance\" card). The\n   others are graphite cards with a faint tint, a top band and their mark in colour. */\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]){background:color-mix(in oklab,var(--acid-ws-id) 7%,#222426)!important;color:var(--mf-text)!important;box-shadow:inset 0 3px 0 var(--acid-ws-id),inset 0 0 0 1px var(--mf-line-2)!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip][data-acid-ws-status]:not([data-acid-ws-active]){background:color-mix(in oklab,var(--acid-ws-id) 16%,#222426)!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]) :is(.wnFoaW_title,.wnFoaW_projectText){color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]) .acid-ws-mark{color:var(--acid-ws-id)!important;--mk-fg:var(--acid-ws-id)!important;--mk-bg:color-mix(in oklab,var(--acid-ws-id) 16%,#222426)!important}\n/* Idle workspaces (no status) stay uncoloured, as in the current skin: no band, a muted mark. */\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]):not([data-acid-ws-status]){box-shadow:inset 0 0 0 1px var(--mf-line-2)!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]):not([data-acid-ws-status]) .acid-ws-mark{color:var(--mf-muted)!important;--mk-fg:var(--mf-muted)!important;--mk-bg:#222426!important}\nhtml[data-acid-chrome=marathon] .mP3x-q_sidebarCol{border-right:1px solid var(--mf-line)}\nhtml[data-acid-chrome=marathon] .acid-ws-commands{background:var(--mf-ground)!important;box-shadow:inset 0 0 0 1px var(--mf-line)}\n/* The composer is a solid panel on the grid. */\nhtml[data-acid-chrome=marathon] .GRgSLq_card{background:var(--mf-panel)!important;border:1px solid var(--mf-line-2)!important}\n\n/* ───────── 3 · inversion and tags ───────── */\n/* Keys invert on hover and while open — white face, black type. */\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] :is(.acid-menus,.acid-window-controls) button:is(:hover,[aria-expanded=true],[aria-pressed=true]){background:var(--mf-paper)!important;color:var(--mf-ink)!important}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-menus button:is(:hover,[aria-expanded=true],[aria-pressed=true]) :is(.acid-hud-icon,.acid-hud-key,.acid-hud-serial){color:var(--mf-ink)!important}\n/* The primary action is the inverted block. */\nhtml[data-acid-chrome=marathon] .GRgSLq_card .GRgSLq_primary{background:var(--mf-paper)!important;color:var(--mf-ink)!important;border-color:var(--mf-paper)!important}\nhtml[data-acid-chrome=marathon] .GRgSLq_card .GRgSLq_primary:hover{background:#fff!important}\n/* \"ACTIVE WORKSPACE\" becomes the status tag: a dark icon square, then the label on the workspace colour. */\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .workspace-detail .acid-meta{display:inline-flex!important;align-items:center;align-self:flex-start;gap:5px;padding:2px 6px 2px 2px;border-radius:3px;background:var(--mf-ws);color:var(--mf-ws-fore)!important;font-size:8px!important;letter-spacing:.04em!important;white-space:nowrap}\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .workspace-detail .acid-meta:before{content:'✓';display:grid;place-items:center;width:13px;height:13px;border-radius:2px;background:var(--mf-ink);color:var(--mf-ws);font:700 9px/1 var(--dsw-font-family,sans-serif)}\n/* Op status as tags; \"needs you\" takes the op's colour. */\nhtml[data-acid-chrome=marathon] .acid-hud-op-text>span{display:inline-block;padding:2px 5px;border-radius:2px;background:var(--mf-raised);color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-hud-op[data-state=attention] .acid-hud-op-text>span{background:var(--acid-ws-id);color:#0B0C0D!important}\n/* Strip ordinals are price tags: white label, black figures. The current strip's tag inverts. */\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection .wnFoaW_projectRow:before{padding:1px 3px!important;background:var(--mf-paper)!important;color:var(--mf-ink)!important;line-height:1!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-active] .wnFoaW_projectRow:before{background:var(--mf-ink)!important;color:var(--mf-paper)!important}\n/* Composer context and model controls are chips; the workspace chip carries the colour square. */\nhtml[data-acid-chrome=marathon] .GRgSLq_card .acid-layered:not(.GRgSLq_primary){border:1px solid var(--mf-line-2)!important;border-radius:3px;background:var(--mf-raised)!important}\n\n/* ───────── 4 · menus and dialogs — the in-game item card ─────────\n   Every secondary surface is built the same way as the game's item tooltip:\n     HEADER BAND  solid colour (the workspace's for workspace things, paper for system things),\n                  a big display title, small tags;\n     BODY         dark panel, quiet notes;\n     ROWS         status square · label · value on the right; hover inverts to paper/ink;\n                  the current row carries a colour band;\n     FOOTER       a darker strip for secondary actions.\n   Square corners on the surface; only tags and chips are rounded. */\nhtml[data-acid-chrome=marathon]{\n  --mf-deep:#111213;\n}\n/* Black or white type for a colour band, from the band's own lightness. Computed on the band\n   itself: a custom property on <html> would resolve against <html>'s colour, not the card's. */\nhtml[data-acid-chrome=marathon] .acid-ws-fly-head{color:oklch(from var(--acid-ws-id,#C5FA31) clamp(0, (0.6 - l) * 1000, 1) 0 0)!important}\nhtml[data-acid-chrome=marathon] :is(.acid-ws-flyout,[data-menu-material],.acid-dialog){background:var(--mf-panel)!important;color:var(--mf-text)!important;border:1px solid var(--mf-line-2)!important;border-radius:0!important;box-shadow:0 18px 44px rgba(0,0,0,.65)!important;padding:0!important;overflow:hidden}\n\n/* Workspace flyout: header band in the workspace colour, ordinal as an inverted tag. */\nhtml[data-acid-chrome=marathon] .acid-ws-flyout{border-top:1px solid var(--mf-line-2)!important;width:min(300px,calc(100vw - 140px))}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-head{background:var(--acid-ws-id);padding:14px 14px 13px 12px!important;gap:12px!important;align-items:start!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-number{align-self:start;padding:3px 5px 2px;background:#0B0C0D;color:var(--acid-ws-id)!important;font:700 13px/1 var(--acid-display)!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-title{display:grid;gap:5px;color:inherit!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-title strong{font:700 19px/1 var(--acid-display)!important;letter-spacing:.01em;text-transform:uppercase;color:inherit!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-title em{font:500 9px/1.2 var(--acid-mono)!important;font-style:normal!important;letter-spacing:.06em;color:inherit!important;opacity:.72}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-meta{display:flex!important;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px!important;border-bottom:1px solid var(--mf-line)!important;background:var(--mf-panel)!important;color:var(--mf-muted)!important;font:700 9px/1 var(--acid-mono)!important;letter-spacing:.1em}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-new{display:inline-flex!important;align-items:center;gap:6px;padding:2px 7px 2px 2px!important;border:0!important;border-radius:3px;background:var(--mf-paper)!important;color:var(--mf-ink)!important;font:700 9px/1 var(--acid-mono)!important;letter-spacing:.08em;cursor:pointer}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-new b{display:grid;place-items:center;width:14px;height:14px;border-radius:2px;background:var(--mf-ink);color:var(--mf-paper);font-size:11px}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-new:hover{background:#fff!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-list{padding:0!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-row{display:grid!important;grid-template-columns:8px minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 12px!important;border:0!important;border-bottom:1px solid var(--mf-line)!important;border-radius:0!important;background:transparent!important;color:var(--mf-text)!important;text-align:left}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-row[aria-current=true]{background:var(--mf-raised)!important;box-shadow:inset 3px 0 0 var(--acid-ws-id)}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-row:hover{background:var(--mf-paper)!important;color:var(--mf-ink)!important;box-shadow:none}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-row:hover .acid-ws-fly-time{color:#55585A!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-time{font:500 9px/1 var(--acid-mono)!important;letter-spacing:.06em;color:var(--mf-muted)!important}\n/* Status as squares, the game's rarity marks. */\nhtml[data-acid-chrome=marathon] .acid-ws-fly-dot{width:8px!important;height:8px!important;border-radius:0!important;border:1px solid var(--mf-line-2)!important;opacity:1!important;background:transparent}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-dot[data-status=attention]{background:var(--acid-ws-id)!important;border-color:var(--acid-ws-id)!important}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-dot[data-status=working]{background:var(--mf-paper)!important;border-color:var(--mf-paper)!important;animation:mf-blink 1.1s steps(2) infinite}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-dot[data-status=done]{background:var(--mf-muted)!important;border-color:var(--mf-muted)!important}\n@keyframes mf-blink{50%{opacity:.25}}\n@media (prefers-reduced-motion:reduce){html[data-acid-chrome=marathon] .acid-ws-fly-dot{animation:none!important}}\n/* Footer strip: overflow and the colour bar live on the darker band. */\nhtml[data-acid-chrome=marathon] .acid-ws-fly-overflow{display:block;width:100%;padding:8px 12px!important;border:0!important;border-bottom:1px solid var(--mf-line)!important;background:var(--mf-deep)!important;color:var(--mf-muted)!important;font:700 9px/1 var(--acid-mono)!important;letter-spacing:.1em;text-align:left;cursor:pointer}\nhtml[data-acid-chrome=marathon] .acid-ws-fly-overflow:hover{color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon] .acid-ws-color{padding:8px 12px!important;border-top:0!important;background:var(--mf-deep)!important}\nhtml[data-acid-chrome=marathon] .acid-ws-color-bar{height:6px!important;border:0!important}\n\n/* Native menus (more, model, context): system surfaces get a paper rule on top and item rows. */\nhtml[data-acid-chrome=marathon] [data-menu-material]{min-width:190px;border-top:2px solid var(--mf-paper)!important}\nhtml[data-acid-chrome=marathon] [data-menu-material] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox],[role=option]){display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px!important;border:0!important;border-bottom:1px solid var(--mf-line)!important;border-radius:0!important;background:transparent!important;color:var(--mf-text)!important;font:13px/1.2 var(--dsw-font-family)!important;text-align:left}\nhtml[data-acid-chrome=marathon] [data-menu-material] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox],[role=option]):last-child{border-bottom:0!important}\nhtml[data-acid-chrome=marathon] [data-menu-material] :is([role=menuitem],[role=menuitemradio],[role=menuitemcheckbox],[role=option]):is(:hover,:focus-visible,[data-highlighted]){background:var(--mf-paper)!important;color:var(--mf-ink)!important;outline:0}\nhtml[data-acid-chrome=marathon] [data-menu-material] :is([aria-checked=true],[aria-selected=true]){box-shadow:inset 3px 0 0 var(--mf-ws)}\nhtml[data-acid-chrome=marathon] [data-menu-material] [role=separator]{height:0;margin:0;border-top:4px solid var(--mf-deep)}\n\n/* Dialogs: a paper header band with a display title; the close button is an ink square. */\n/* Content in the picker, workspace-colour and token dialogs sits directly in the dialog, so the\n   dialog keeps its side and bottom padding and the header band bleeds out to the edges. */\nhtml[data-acid-chrome=marathon] .acid-dialog{min-width:min(420px,calc(100vw - 32px));padding:0 18px 18px!important}\nhtml[data-acid-chrome=marathon] .acid-dialog::backdrop{background:rgba(8,9,10,.72)}\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-color-system{margin:-16px -18px -18px!important}\nhtml[data-acid-chrome=marathon] .acid-dialog-heading{display:flex!important;align-items:center;justify-content:space-between;gap:12px;margin:0 -18px 16px!important;padding:14px 14px 13px 16px!important;background:var(--mf-paper)!important;color:var(--mf-ink)!important;border:0!important}\nhtml[data-acid-chrome=marathon] .acid-dialog-heading h2{margin:0!important;font:700 22px/1 var(--acid-display)!important;letter-spacing:.01em;text-transform:uppercase;color:inherit!important}\nhtml[data-acid-chrome=marathon] .acid-dialog-heading button{display:grid;place-items:center;width:26px;height:26px;padding:0!important;border:0!important;border-radius:2px;background:var(--mf-ink)!important;color:var(--mf-paper)!important;font:16px/1 var(--dsw-font-family)!important;cursor:pointer}\n\n/* SYS drawer: the tools are menu rows; the day/night switch is a segmented chip. */\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer-body{background:var(--mf-panel)!important;border-top:2px solid var(--mf-paper)!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer-tools{gap:0!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer-tool{border:0!important;border-bottom:1px solid var(--mf-line)!important;border-radius:0!important;background:transparent!important;color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-drawer-tool:is(:hover,:focus-visible){background:var(--mf-paper)!important;color:var(--mf-ink)!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-mode-switch{gap:3px!important;padding:3px!important;border:1px solid var(--mf-line-2)!important;border-radius:3px;background:var(--mf-deep)!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-mode-switch button{border:0!important;border-radius:2px!important;background:transparent!important;color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea .acid-mode-switch button[aria-pressed=true]{background:var(--mf-paper)!important;color:var(--mf-ink)!important}\n/* \"More\" is a system entry, not an accent: neutral outline, inverts on hover. */\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea :is(._5Qcc8a_trigger,.AnXs9G_trigger){border:1px solid var(--mf-line-2)!important;border-radius:3px!important;background:var(--mf-raised)!important;color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon][data-acid-sidebar=next] .wtg9ga_footArea :is(._5Qcc8a_trigger,.AnXs9G_trigger):hover{background:var(--mf-paper)!important;color:var(--mf-ink)!important;border-color:var(--mf-paper)!important}\n/* An open drawer is a selected state: the handle inverts instead of turning into a colour slab. */\nhtml[data-acid-chrome=marathon][data-industrial-acid] .acid-drawer-handle[data-state=open]{background:var(--mf-paper)!important;color:var(--mf-ink)!important;border-top-color:var(--mf-paper)!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid] .acid-drawer-handle[data-state=open] *{color:inherit!important}\n\n/* Thin-rail tooltip: a tag — colour square, label. */\nhtml[data-acid-chrome=marathon] .acid-thin-tip{border:1px solid var(--mf-line-2)!important;border-radius:3px!important;background:var(--mf-panel)!important;color:var(--mf-text)!important;box-shadow:0 8px 20px rgba(0,0,0,.55)!important}\n\n/* ───────── 5 · colour system — the factions screen ─────────\n   Sections are numbered like the game's menus (inverted A/B/C tag, display title); colour sets are\n   cards and the chosen one inverts; workspaces read as an inventory list (ordinal price tag, mark\n   chip, AUTO/CUSTOM tags); the editor sits on the darker band; contrast is a stat tile. */\nhtml[data-acid-chrome=marathon] .acid-dialog.acid-cs-dialog{width:min(940px,calc(100vw - 36px))}\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-dialog-heading h2:after{content:'01 / COLOR SYSTEM';display:block;margin-top:6px;font:700 9px/1 var(--acid-mono);letter-spacing:.14em;opacity:.55}\nhtml[data-acid-chrome=marathon] .acid-color-system{margin:0!important;border:0!important;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-col{padding:16px 16px 0!important;gap:12px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-col+.acid-cs-col{border-left:1px solid var(--mf-line)!important;background:#18191B}\nhtml[data-acid-chrome=marathon] .acid-cs-workspaces{padding-bottom:16px!important}\n/* Section heads: inverted letter tag · display title · zh label on the right. */\nhtml[data-acid-chrome=marathon] .acid-cs-head{align-items:center!important;gap:10px!important;padding-bottom:10px!important;border-bottom:1px solid var(--mf-line)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-head>span:first-child{display:grid;place-items:center;width:18px;height:18px;border-radius:2px;background:var(--mf-paper);color:var(--mf-ink)!important;font:700 10px/1 var(--acid-mono)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-head>b{font:700 15px/1 var(--acid-display)!important;letter-spacing:.03em}\nhtml[data-acid-chrome=marathon] .acid-cs-head>span:last-child{margin-left:auto;font:12px/1 var(--dsw-font-family)!important;color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-note{margin:0!important;color:var(--mf-muted)!important;font:12px/1.45 var(--dsw-font-family)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-note:before{content:'◦ '}\n/* Colour sets: cards; the chosen set inverts and carries a check tag. */\nhtml[data-acid-chrome=marathon] .acid-cs-sets{gap:6px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-set{position:relative;gap:9px!important;padding:10px!important;border:1px solid var(--mf-line-2)!important;border-radius:3px!important;background:var(--mf-raised)!important;color:var(--mf-text)!important;box-shadow:none!important}\nhtml[data-acid-chrome=marathon] .acid-cs-set:hover{border-color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-set[aria-pressed=true]{background:var(--mf-paper)!important;border-color:var(--mf-paper)!important;color:var(--mf-ink)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-set[aria-pressed=true] .acid-cs-set-name>b:before{content:'✓';display:inline-grid;place-items:center;width:12px;height:12px;margin-right:6px;border-radius:2px;background:var(--mf-ink);color:var(--mf-paper);font-size:8px;vertical-align:1px}\nhtml[data-acid-chrome=marathon] .acid-cs-set-name>b{font:700 10px/1 var(--acid-mono)!important;letter-spacing:.1em}\nhtml[data-acid-chrome=marathon] .acid-cs-set-name>span{color:inherit!important;opacity:.6}\nhtml[data-acid-chrome=marathon] .acid-cs-set-strip{gap:2px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-set-strip>i{height:16px!important}\n/* Workspace list: an inventory list on the panel. */\nhtml[data-acid-chrome=marathon] .acid-cs-list{border:1px solid var(--mf-line)!important;background:var(--mf-panel);max-height:min(380px,calc(100dvh - 380px))!important}\nhtml[data-acid-chrome=marathon] .acid-cs-ws+.acid-cs-ws{border-top:1px solid var(--mf-line)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-row{gap:10px!important;padding:8px 10px 8px 8px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-row:hover{background:var(--mf-raised)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-ws[data-open]{background:var(--mf-raised)!important;box-shadow:inset 3px 0 0 var(--acid-ws-id)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-mark{width:30px!important;height:34px!important;padding:3px 5px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-mark>.acid-ws-mark{transform:scale(.6)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-num{width:auto!important;padding:2px 4px;background:var(--mf-paper);color:var(--mf-ink);font:700 11px/1 var(--acid-display)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-ws[data-open] .acid-cs-num{background:var(--mf-ink);color:var(--mf-paper);box-shadow:inset 0 0 0 1px var(--mf-line-2)}\nhtml[data-acid-chrome=marathon] .acid-cs-name>span{font:700 12px/1.1 var(--acid-display)!important;letter-spacing:.03em}\nhtml[data-acid-chrome=marathon] .acid-cs-name>small{color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-tag{padding:3px 6px!important;border:1px solid var(--mf-line-2)!important;border-radius:3px;background:transparent;color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-tag[data-custom]{background:var(--mf-paper)!important;border-color:var(--mf-paper)!important;color:var(--mf-ink)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-swatch{width:14px!important;height:14px!important;box-shadow:none!important}\nhtml[data-acid-chrome=marathon] .acid-cs-row>code{width:58px!important;color:var(--mf-muted)}\n/* The editor sits on the dark band, like the item card's action rows. */\nhtml[data-acid-chrome=marathon] .acid-cs-edit{margin:0 0 0 3px;padding:12px 12px 12px 48px!important;gap:12px 14px!important;background:var(--mf-deep);border-top:1px solid var(--mf-line)}\nhtml[data-acid-chrome=marathon] .acid-cs-picks{gap:4px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-picks>button{width:22px!important;height:22px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-picks>button[aria-pressed=true]{outline:2px solid var(--mf-paper)!important;outline-offset:2px}\nhtml[data-acid-chrome=marathon] .acid-cs-edit .acid-color-field{min-width:220px!important}\n/* Colour fields everywhere: mono caption, square swatch, dark HEX well. */\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-color-field>label{margin-bottom:6px!important;font:700 9px/1 var(--acid-mono)!important;letter-spacing:.12em;color:var(--mf-muted)}\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-color-inputs{gap:6px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-color-inputs input[type=color]{width:36px;height:34px;padding:3px;border:1px solid var(--mf-line-2);border-radius:0;background:var(--mf-deep)}\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-color-inputs input[type=text]{flex:1;min-width:0;height:34px;padding:0 10px;border:1px solid var(--mf-line-2);border-radius:0;background:var(--mf-deep);color:var(--mf-text);font:700 12px/1 var(--acid-mono);letter-spacing:.06em}\nhtml[data-acid-chrome=marathon] .acid-cs-dialog .acid-color-inputs input[type=text]:focus{outline:0;border-color:var(--mf-paper)}\nhtml[data-acid-chrome=marathon] .acid-cs-reset,html[data-acid-chrome=marathon] .acid-cs-foot>button{padding:7px 10px!important;border:1px solid var(--mf-line-2)!important;border-radius:3px!important;background:var(--mf-raised)!important;color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon] :is(.acid-cs-reset,.acid-cs-foot>button):not(:disabled):hover{background:var(--mf-paper)!important;border-color:var(--mf-paper)!important;color:var(--mf-ink)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-reset:disabled{opacity:.35}\n/* Segmented choices: a chip group whose chosen chip inverts. */\nhtml[data-acid-chrome=marathon] .acid-cs-seg{gap:3px;padding:3px;border:1px solid var(--mf-line-2)!important;border-radius:3px;background:var(--mf-deep)}\nhtml[data-acid-chrome=marathon] .acid-cs-seg>button{padding:8px 0!important;border:0!important;border-radius:2px!important;color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-seg>button:hover{color:var(--mf-text)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-seg>button[aria-pressed=true]{background:var(--mf-paper)!important;color:var(--mf-ink)!important}\n/* Contrast as a stat tile: the figure in display type, the label in mono. */\nhtml[data-acid-chrome=marathon] .acid-cs-contrast{display:grid!important;grid-template-columns:auto 1fr;align-items:end;gap:4px 12px!important;padding:10px 12px;border:1px solid var(--mf-line);background:var(--mf-deep)}\nhtml[data-acid-chrome=marathon] .acid-cs-contrast>b{padding:0!important;background:none!important;color:var(--mf-text)!important;font:700 22px/1 var(--acid-display)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-contrast>span{font:700 9px/1.3 var(--acid-mono)!important;letter-spacing:.1em;color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-follow{gap:12px!important}\nhtml[data-acid-chrome=marathon] .acid-cs-follow>span{font:13px/1.2 var(--dsw-font-family)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-follow small{color:var(--mf-muted)!important}\n/* Footer: the darker strip across the column. */\nhtml[data-acid-chrome=marathon] .acid-cs-foot{margin:auto -16px 0!important;padding:10px 16px!important;border-top:1px solid var(--mf-line)!important;background:var(--mf-deep);font:700 9px/1 var(--acid-mono)!important;letter-spacing:.1em;color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon] .acid-cs-foot>span:before{content:'';display:inline-block;width:6px;height:6px;margin-right:7px;background:var(--mf-ws);vertical-align:1px}\n\n/* ───────── 6 · open ground and the home whale ─────────\n   Harness paints the conversation an opaque base colour over the centre column, so the crosshair\n   grid goes on the conversation root itself. It is found by stable attributes, not a hashed class:\n   the root carries data-phase and contains the composer (the editor also has data-phase, but\n   never contains the composer card). */\nhtml[data-acid-chrome=marathon] [data-phase]:has([data-composer-card]){background-image:var(--mf-grid)!important;background-position:-8px -8px!important}\n/* Home whale, Harness's easter egg (click empty space on the home screen). Its code fill is\n   lettered with the canvas's computed font and --home-whale-code-ink, so the unknown script is a\n   font swap and the ink takes the workspace colour instead of grey. Glyphs: tools/cipher-font.cjs. */\n@font-face{font-family:Acid Cipher;src:url(data:font/otf;base64,T1RUTwAJAIAAAwAQQ0ZGIKF5+WgAAAfsAAAnpE9TLzJo7GWIAAABAAAAAGBjbWFwGOsbHgAABKgAAAMkaGVhZC/CXSgAAACcAAAANmhoZWECvQK5AAAA1AAAACRobXR44QAAAAAAL5AAAAGAbWF4cABgUAAAAAD4AAAABm5hbWUK4I8OAAABYAAAA0hwb3N0AAMAAAAAB8wAAAAgAAEAAAABAABisgRxXw889QADArwAAAAA5yoNXAAAAADnKg1cAAAAAAJYArwAAAADAAIAAAAAAAAAAQAAArwAAAAAAlgAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAGAAAFAAAGAAAAADAlgB9AAFAAACigK7AAAAjAKKArsAAAHfADEBAgAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAABYWFhYAEAAIAB+ArwAAAAAArwAAAAAAAEAAAAAAfQCvAAgACAAAAAAACIBngABAAAAAAAAAD4AsQABAAAAAAABAAsAAAABAAAAAAACAAcAIQABAAAAAAADABUBawABAAAAAAAEABMANgABAAAAAAAFAAUAogABAAAAAAAGABEAbwABAAAAAAAHAAEABAABAAAAAAAIAAEABAABAAAAAAAJAAEABAABAAAAAAAKAAEABAABAAAAAAALAAEABAABAAAAAAAMAAEABAABAAAAAAANAAEABAABAAAAAAAOAAEABAABAAAAAAAQAAsAAAABAAAAAAARAAcAIQADAAEECQAAAHwA7wADAAEECQABABYACwADAAEECQACAA4AKAADAAEECQADACoBgAADAAEECQAEACYASQADAAEECQAFAAoApwADAAEECQAGACIAgAADAAEECQAHAAIAEwADAAEECQAIAAIAEwADAAEECQAJAAIAEwADAAEECQAKAAIAEwADAAEECQALAAIAEwADAAEECQAMAAIAEwADAAEECQANAAIAEwADAAEECQAOAAIAEwADAAEECQAQABYACwADAAEECQARAA4AKEFjaWQgQ2lwaGVyAEEAYwBpAGQAIABDAGkAcABoAGUAclJlZ3VsYXIAUgBlAGcAdQBsAGEAckFjaWQgQ2lwaGVyIFJlZ3VsYXIAQQBjAGkAZAAgAEMAaQBwAGgAZQByACAAUgBlAGcAdQBsAGEAckFjaWRDaXBoZXJSZWd1bGFyAEEAYwBpAGQAQwBpAHAAaABlAHIAUgBlAGcAdQBsAGEAcjEuMDAwADEALgAwADAAME9yaWdpbmFsIGdseXBocyBmb3IgdGhlIGRzaC1pbmR1c3RyaWFsLWFjaWQtc2tpbi4gTUlUIExpY2Vuc2UuAE8AcgBpAGcAaQBuAGEAbAAgAGcAbAB5AHAAaABzACAAZgBvAHIAIAB0AGgAZQAgAGQAcwBoAC0AaQBuAGQAdQBzAHQAcgBpAGEAbAAtAGEAYwBpAGQALQBzAGsAaQBuAC4AIABNAEkAVAAgAEwAaQBjAGUAbgBzAGUALiA6QWNpZCBDaXBoZXIgUmVndWxhcgAgADoAQQBjAGkAZAAgAEMAaQBwAGgAZQByACAAUgBlAGcAdQBsAGEAcgAAAAEAAwABAAAADAAEAxgAAADCAIAABgBCAAAAIAAhACIAIwAkACUAJgAnACgAKQAqACsALAAtAC4ALwAwADEAMgAzADQANQA2ADcAOAA5ADoAOwA8AD0APgA/AEAAQQBCAEMARABFAEYARwBIAEkASgBLAEwATQBOAE8AUABRAFIAUwBUAFUAVgBXAFgAWQBaAFsAXABdAF4AXwBgAGEAYgBjAGQAZQBmAGcAaABpAGoAawBsAG0AbgBvAHAAcQByAHMAdAB1AHYAdwB4AHkAegB7AHwAfQB+//8AAAAAACAAIQAiACMAJAAlACYAJwAoACkAKgArACwALQAuAC8AMAAxADIAMwA0ADUANgA3ADgAOQA6ADsAPAA9AD4APwBAAEEAQgBDAEQARQBGAEcASABJAEoASwBMAE0ATgBPAFAAUQBSAFMAVABVAFYAVwBYAFkAWgBbAFwAXQBeAF8AYABhAGIAYwBkAGUAZgBnAGgAaQBqAGsAbABtAG4AbwBwAHEAcgBzAHQAdQB2AHcAeAB5AHoAewB8AH0Afv//AAD/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/h/+H/4f/hAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAEAQABAQESQWNpZENpcGhlclJlZ3VsYXIAAQEBSfgbAPgcAvgdA/geBIuL+VD47AUdAAAD9Q8dAAAEtBGLHQAAJ6QSHgoAFChXFChXFChvHg8eDx4KABQoVxQoVxQobx4PHg8MBwBjAgABAAYAGQAkACsAMAA3AD4ARQBMAFMAWgBhAGgAbwB2AH0AhACLAJIAmQCgAKcArgC1ALwAwwDKANEA2ADfAOYA7QD0APsBAgEJARABFwEeASUBLAEzAToBQQFIAU8BVgFdAWQBawFyAXkBgAGHAY4BlQGcAaMBqgGxAbgBvwHGAc0B1AHbAeIB6QHwAfcB/gIFAgwCEwIaAiECKAIvAjYCPQJEAksCUgJZAmACZwJuAnUCfAKDAooCkQKYAp8CpgKtArQCuwLCMS4wMDBBY2lkIENpcGhlciBSZWd1bGFyQWNpZCBDaXBoZXJSZWd1bGFyc3BhY2V1bmkwMDIxdW5pMDAyMnVuaTAwMjN1bmkwMDI0dW5pMDAyNXVuaTAwMjZ1bmkwMDI3dW5pMDAyOHVuaTAwMjl1bmkwMDJBdW5pMDAyQnVuaTAwMkN1bmkwMDJEdW5pMDAyRXVuaTAwMkZ1bmkwMDMwdW5pMDAzMXVuaTAwMzJ1bmkwMDMzdW5pMDAzNHVuaTAwMzV1bmkwMDM2dW5pMDAzN3VuaTAwMzh1bmkwMDM5dW5pMDAzQXVuaTAwM0J1bmkwMDNDdW5pMDAzRHVuaTAwM0V1bmkwMDNGdW5pMDA0MHVuaTAwNDF1bmkwMDQydW5pMDA0M3VuaTAwNDR1bmkwMDQ1dW5pMDA0NnVuaTAwNDd1bmkwMDQ4dW5pMDA0OXVuaTAwNEF1bmkwMDRCdW5pMDA0Q3VuaTAwNER1bmkwMDRFdW5pMDA0RnVuaTAwNTB1bmkwMDUxdW5pMDA1MnVuaTAwNTN1bmkwMDU0dW5pMDA1NXVuaTAwNTZ1bmkwMDU3dW5pMDA1OHVuaTAwNTl1bmkwMDVBdW5pMDA1QnVuaTAwNUN1bmkwMDVEdW5pMDA1RXVuaTAwNUZ1bmkwMDYwdW5pMDA2MXVuaTAwNjJ1bmkwMDYzdW5pMDA2NHVuaTAwNjV1bmkwMDY2dW5pMDA2N3VuaTAwNjh1bmkwMDY5dW5pMDA2QXVuaTAwNkJ1bmkwMDZDdW5pMDA2RHVuaTAwNkV1bmkwMDZGdW5pMDA3MHVuaTAwNzF1bmkwMDcydW5pMDA3M3VuaTAwNzR1bmkwMDc1dW5pMDA3NnVuaTAwNzd1bmkwMDc4dW5pMDA3OXVuaTAwN0F1bmkwMDdCdW5pMDA3Q3VuaTAwN0R1bmkwMDdFAAAAAYsBjAGNAY4BjwGQAZEBkgGTAZQBlQGWAZcBmAGZAZoBmwGcAZ0BngGfAaABoQGiAaMBpAGlAaYBpwGoAakBqgGrAawBrQGuAa8BsAGxAbIBswG0AbUBtgG3AbgBuQG6AbsBvAG9Ab4BvwHAAcEBwgHDAcQBxQHGAccByAHJAcoBywHMAc0BzgHPAdAB0QHSAdMB1AHVAdYB1wHYAdkB2gHbAdwB3QHeAd8B4AHhAeIB4wHkAeUB5gHnAegB6QBgAgABAAQABwBOAIYA9wFeAb4CPAJaArkDGANrA7QD0QPjA/MERQTSBXIGEganB0cH6wiACRkJuQpOCmwKlwrgCxALVgudDA4Mew0WDYkN0w5FDsAPSw/JEEMQkBDXES8ReBIEEnUS1xNTE8MUMRSjFREVdRXVFkYWzxcNF28XwBgkGGoYexiYGPsZNxmaGcsZ7RpOGqUa7BtPG7Ab+RxOHJkc2R0vHZId9B5JHrAe9h82H4AfsSAVIGggviEjIYQh6CIs+OwO+OwO+Oz3XPjsFe+LBYvvBSeLBYv7XBX3XIsFi+8F+1yLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/wkFe+LBYvvBSeLBQ747O/47BXviwWL7wUniwX3XCcV74sFi+8FJ4sF+1z7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sFDvjs7/iIFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7wPtcFfiIiwWL7wX8iIsF7/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7wPtcFfiIiwWL7wX8iIsF7/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwUO+Oz3XPjsFe+LBYvvBSeLBSf7XBX4JIsFi+8F/CSLBe/7XBXviwWL7wUniwUn+1wV98CLBYvvBfvAiwXv+1wV74sFi+8FJ4sF+1z7XBX4JIsFi+8F/CSLBfdc+1wV74sFi+8FJ4sFDvjsi/jsFe+LBYvvBSeLBfgk+1wV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBSf7XBXviwWL7wUniwUn+1wV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBfgk+1wV74sFi+8FJ4sFDvjs7/jsFfdciwWL7wX7XIsFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBftc+1wV74sFi+8FJ4sF98AnFe+LBYvvBSeLBfvA+1wV74sFi+8FJ4sFi/tcFfgkiwWL7wX8JIsFDvjs91z47BXviwWL7wUniwWL+1wV74sFi+8FJ4sFDvjs91z47BXviwWL7wUniwUn+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBe/7XBXviwWL7wUniwUO+Oz3XPjsFe+LBYvvBSeLBe/7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBQ747Iv4iBXviwWL7wUniwX3XPtcFe+LBYvvBSeLBSf7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBfdc+1wV74sFi+8FJ4sFDvjs91z4iBXviwWL7wUniwWL+1wV74sFi+8FJ4sF+1z7XBX4iIsFi+8F/IiLBfdc+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Pdc7xXviwWL7wUniwUn+1wV74sFi+8FJ4sFDvjs7/fAFffAiwWL7wX7wIsFDvjs91yLFe+LBYvvBSeLBQ747Pgk+OwV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBSf7XBXviwWL7wUniwUn+1wV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBSf7XBXviwWL7wUniwUO+OyL+IgV+IiLBYvvBfyIiwWL+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV+IiLBYvvBfyIiwUO+Oz3XPjsFe+LBYvvBSeLBftc+1wV+IiLBYvvBfyIiwWL+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF98AnFfdciwWL7wX7XIsF+8D7XBXviwWL7wUniwX3wCcV91yLBYvvBftciwX7wPtcFfiIiwWL7wX8iIsFDvjs91z47BXviwWL7wUniwX7XPtcFfiIiwWL7wX8iIsFi/tcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFfdciwWL7wX7XIsF+CQnFe+LBYvvBSeLBfwk+1wV91yLBYvvBftciwX4JCcV74sFi+8FJ4sF/CT7XBX4iIsFi+8F/IiLBQ747Iv4iBX4iIsFi+8F/IiLBYv7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBX3XIsFi+8F+1yLBffAJxX3XIsFi+8F+1yLBfvA+1wV91yLBYvvBftciwX3wCcV91yLBYvvBftciwX7wPtcFfiIiwWL7wX8iIsFDvjs91z47BXviwWL7wUniwX7XPtcFfiIiwWL7wX8iIsFi/tcFe+LBYvvBSeLBffAJxX3XIsFi+8F+1yLBfvA+1wV74sFi+8FJ4sF98AnFfdciwWL7wX7XIsF+8D7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBX4iIsFi+8F/IiLBQ747Pdc+OwV74sFi+8FJ4sF+1z7XBX4iIsFi+8F/IiLBYv7XBXviwWL7wUniwX3wCcV91yLBYvvBftciwX7wPtcFe+LBYvvBSeLBffAJxX3XIsFi+8F+1yLBfvA+1wV74sFi+8FJ4sF98AnFfdciwWL7wX7XIsF+8D7XBXviwWL7wUniwX3wCcV91yLBYvvBftciwX7wPtcFfiIiwWL7wX8iIsFDvjsi/iIFfiIiwWL7wX8iIsFi/tcFe+LBYvvBSeLBffAJxX3XIsFi+8F+1yLBfvA+1wV74sFi+8FJ4sF98AnFfdciwWL7wX7XIsF+8D7XBX3XIsFi+8F+1yLBfgkJxXviwWL7wUniwX8JPtcFfdciwWL7wX7XIsF+CQnFe+LBYvvBSeLBfwk+1wV+IiLBYvvBfyIiwUO+OyL+IgV+IiLBYvvBfyIiwWL+1wV74sFi+8FJ4sF98AnFfdciwWL7wX7XIsF+8D7XBXviwWL7wUniwX3wCcV91yLBYvvBftciwX7wPtcFfdciwWL7wX7XIsF98AnFfdciwWL7wX7XIsF+8D7XBX3XIsFi+8F+1yLBffAJxX3XIsFi+8F+1yLBfvA+1wV+IiLBYvvBfyIiwUO+Oz3XPjsFe+LBYvvBSeLBftc+1wV+IiLBYvvBfyIiwWL+1wV91yLBYvvBftciwX4JCcV74sFi+8FJ4sF/CT7XBX3XIsFi+8F+1yLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFfiIiwWL7wX8iIsFDvjsi/iIFfiIiwWL7wX8iIsFi/tcFfdciwWL7wX7XIsF+CQnFe+LBYvvBSeLBfwk+1wV91yLBYvvBftciwX4JCcV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX3wCcV91yLBYvvBftciwX7wPtcFe+LBYvvBSeLBffAJxX3XIsFi+8F+1yLBfvA+1wV+IiLBYvvBfyIiwUO+Oz3XPgkFe+LBYvvBSeLBYv8JBXviwWL7wUniwUO+Oz3XPgkFe+LBYvvBSeLBYv8JBXviwWL7wUniwUn+1wV74sFi+8FJ4sFDvjs+CT4iBXviwWL7wUniwUn+1wV74sFi+8FJ4sF+1z7XBX3XIsFi+8F+1yLBfdc+1wV74sFi+8FJ4sF7/tcFe+LBYvvBSeLBQ747Iv4JBX4iIsFi+8F/IiLBfdc+1wV74sFi+8FJ4sF+1z7XBX4iIsFi+8F/IiLBQ747Iv4iBXviwWL7wUniwXv+1wV74sFi+8FJ4sF7/tcFfdciwWL7wX7XIsFJ/tcFe+LBYvvBSeLBSf7XBXviwWL7wUniwUO+Ozv+OwV98CLBYvvBfvAiwX3XPtcFe+LBYvvBSeLBSf7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/wkFe+LBYvvBSeLBQ747Iv4iBX4iIsFi+8F/IiLBYv7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sF91wnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sFi/tcFfiIiwWL7wX8iIsFDvjsi/jsFe+LBYvvBSeLBfdcJxXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBX3wIsFi+8F+8CLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BXviwWL7wUniwX4JCcV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwX8JPtcFfdciwWL7wX7XIsF98AnFfdciwWL7wX7XIsFJ/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7XPtcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX8JPtcFfiIiwWL7wX8iIsFDvjsi/jsFfdciwWL7wX7XIsF98AnFfdciwWL7wX7XIsF7/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwX7XPtcFffAiwWL7wX7wIsF91z7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BXviwWL7wUniwX3XCcV98CLBYvvBfvAiwX7XPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwX3XPyIFffAiwWL7wX7wIsFDvjsi/jsFfiIiwWL7wX8iIsFi/tcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBYv7XBX4iIsFi+8F/IiLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFffAiwWL7wX7wIsFDvjsi/jsFe+LBYvvBSeLBfgkJxXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF91wnFffAiwWL7wX7wIsFDvjsi/jsFfdciwWL7wX7XIsF98AnFfdciwWL7wX7XIsF+8D7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX4JCcV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BX4iIsFi+8F/IiLBe/7XBXviwWL7wUniwX3wCcV74sFi+8FJ4sF+8D7XBXviwWL7wUniwX3wCcV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sF/CT7XBX4iIsFi+8F/IiLBQ747Iv47BXviwWL7wUniwX4JCcV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwUn+1wV91yLBYvvBftciwUn+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFDvjs98D47BX3XIsFi+8F+1yLBSf8JBX3wIsFi+8F+8CLBfdc+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBfvA+1wV+CSLBYvvBfwkiwUO+OyL+OwV74sFi+8FJ4sFi/wkFfiIiwWL7wX8iIsF+CT7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BX4iIsFi+8F/IiLBfdc+1wV74sFi+8FJ4sF91z7wBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBftc+1wV98CLBYvvBfvAiwUO+Ozv+OwV+CSLBYvvBfwkiwXv/CQV98CLBYvvBfvAiwX3XPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFDvjsi/jsFffAiwWL7wX7wIsF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBftc+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBftc+1wV+CSLBYvvBfwkiwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwUO+OyL+OwV+IiLBYvvBfyIiwWL+1wV91yLBYvvBftciwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFffAiwWL7wX7wIsF+CQnFe+LBYvvBSeLBQ747Pgk+OwV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwX8JPtcFfiIiwWL7wX8iIsFDvjsi/jsFfiIiwWL7wX8iIsFi/tcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBX4JIsFi+8F/CSLBYv7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sF+1z7XBXviwWL7wUniwWL+1wV+IiLBYvvBfyIiwUO+OyL+OwV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV98CLBYvvBfvAiwWL+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBftc+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BX3XIsFi+8F+1yLBfgkJxXviwWL7wUniwX8JPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV+CSLBYvvBfwkiwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBX4JIsFi+8F/CSLBQ747Iv47BXviwWL7wUniwX4JCcV74sFi+8FJ4sF/CT7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFfiIiwWL7wX8iIsFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFDvjsi/jsFfgkiwWL7wX8JIsFi/tcFfdciwWL7wX7XIsFi/tcFfdciwWL7wX7XIsFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBX3XIsFi+8F+1yLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv47BX3wIsFi+8F+8CLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFfdciwWL7wX7XIsF98AnFfdciwWL7wX7XIsFDvjs91z47BXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sF+1z7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sF+1z7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sF+1z7XBXviwWL7wUniwUO+OyL+OwV91yLBYvvBftciwX3wCcV91yLBYvvBftciwWL+1wV74sFi+8FJ4sF+8D87BX4iIsFi+8F/IiLBQ747O/47BX3wIsFi+8F+8CLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFffAiwWL7wX7wIsFDvjsi/jsFe+LBYvvBSeLBYv7XBXviwWL7wUniwXv+1wV74sFi+8FJ4sF7/tcFe+LBYvvBSeLBe/7XBXviwWL7wUniwXv+1wV74sFi+8FJ4sFDvjs7/jsFffAiwWL7wX7wIsF91z7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sF+1z7XBX3wIsFi+8F+8CLBQ747Pdc+OwV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7wPtcFe+LBYvvBSeLBfgkJxXviwWL7wUniwUO+OyLixX4iIsFi+8F/IiLBQ747O/47BXviwWL7wUniwXv+1wV74sFi+8FJ4sFDvjsi/gkFffAiwWL7wX7wIsF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV91yLBYvvBftciwX3wCcV74sFi+8FJ4sFDvjs91z4JBX3XIsFi+8F+1yLBYv7wBX3wIsFi+8F+8CLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFDvjsi/gkFe+LBYvvBSeLBfdcJxXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFffAiwWL7wX7wIsFi/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7XPtcFfdciwWL7wX7XIsFDvjs91z3XBX3wIsFi+8F+8CLBfdc+1wV74sFi+8FJ4sF+1z7XBX3wIsFi+8F+8CLBQ747Pdc91wV98CLBYvvBfvAiwWL+8AV98CLBYvvBfvAiwUO+OyL+CQV74sFi+8FJ4sF91wnFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBftc+1wV91yLBYvvBftciwWL+1wV74sFi+8FJ4sFDvjsi/gkFe+LBYvvBSeLBfdcJxXviwWL7wUniwWL+1wV91yLBYvvBftciwWL+1wV91yLBYvvBftciwWL+1wV74sFi+8FJ4sFi/tcFffAiwWL7wX7wIsFDvjs91z4JBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV98CLBYvvBfvAiwUO+OyL+CQV74sFi+8FJ4sF91wnFffAiwWL7wX7wIsFi/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7XPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV98CLBYvvBfvAiwUO+Oz3XPgkFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7XPtcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7XPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFDvjs91z4JBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFffAiwWL7wX7wIsFi/tcFe+LBYvvBSeLBYv7XBX3wIsFi+8F+8CLBQ747Iv4JBXviwWL7wUniwX3XCcV91yLBYvvBftciwWL+1wV74sFi+8FJ4sF7/tcFfdciwWL7wX7XIsFJ/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwUO+Oz3XPgkFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV98CLBYvvBfvAiwWL+1wV91yLBYvvBftciwWL+1wV91yLBYvvBftciwUO+Oz3XPgkFffAiwWL7wX7wIsF91z7XBXviwWL7wUniwX7XPtcFffAiwWL7wX7wIsFi/vAFffAiwWL7wX7wIsFDvjs+CT4JBXviwWL7wUniwWL+1wV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX3XCcV98CLBYvvBfvAiwX3XPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwUO+Oz4JPgkFe+LBYvvBSeLBYv7XBXviwWL7wUniwX7XPtcFffAiwWL7wX7wIsFi/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX7XPtcFe+LBYvvBSeLBfdcJxXviwWL7wUniwUO+OyL+CQV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sF+1z7XBX3wIsFi+8F+8CLBQ747Pgk+CQV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sF/CT7XBXviwWL7wUniwX3XCcV98CLBYvvBfvAiwUO+OyL+CQV91yLBYvvBftciwX3wCcV91yLBYvvBftciwX7XPtcFe+LBYvvBSeLBYv7XBXviwWL7wUniwX3XCcV91yLBYvvBftciwXv+1wV74sFi+8FJ4sFJ/tcFfdciwWL7wX7XIsFDvjsi/gkFe+LBYvvBSeLBe/7wBX4JIsFi+8F/CSLBe/7XBXviwWL7wUniwX3XCcV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Pdc+CQV98CLBYvvBfvAiwUn+8AV+CSLBYvvBfwkiwX3wPtcFe+LBYvvBSeLBfvA+1wV+CSLBYvvBfwkiwUO+OyL+CQV74sFi+8FJ4sF98AnFfdciwWL7wX7XIsF+8D7wBX4iIsFi+8F/IiLBfgk+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Iv3XBX4iIsFi+8F/IiLBffA+1wV91yLBYvvBftciwUn+1wV98CLBYvvBfvAiwUO+OyL+CQV+IiLBYvvBfyIiwWL+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBfwk+1wV74sFi+8FJ4sF+CQnFe+LBYvvBSeLBYv7XBXviwWL7wUniwX7wPtcFfgkiwWL7wX8JIsFDvjsi/gkFe+LBYvvBSeLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBX3wIsFi+8F+8CLBfgkJxXviwWL7wUniwUO+OyL+CQV+IiLBYvvBfyIiwX3XPtcFe+LBYvvBSeLBftc+1wV74sFi+8FJ4sF91wnFe+LBYvvBSeLBftc+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747Pdc+OwV91yLBYvvBftciwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBSf7XBX3XIsFi+8F+1yLBe/7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFfdciwWL7wX7XIsFDvjs91z47BXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBYv7XBX3XIsFi+8F+1yLBYv7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFe+LBYvvBSeLBQ747O/47BX3XIsFi+8F+1yLBe/7XBXviwWL7wUniwWL+1wV74sFi+8FJ4sFi/tcFfdciwWL7wX7XIsFi/tcFe+LBYvvBSeLBYv7XBXviwWL7wUniwUn+1wV91yLBYvvBftciwUO+Ozv+CQV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBfdcJxXviwWL7wUniwX3XCcV74sFi+8FJ4sFJ/tcFe+LBYvvBSeLBQ4CWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAACWAAAAlgAAAJYAAA=) format('opentype');font-weight:100 900;font-style:normal;font-display:block}\nhtml[data-acid-chrome=marathon] [data-home-whale]{font-family:'Acid Cipher',monospace!important;--home-whale-code-ink:var(--mf-ws);color:var(--mf-ws)!important;filter:none!important;opacity:.3!important}\n\n/* ───────── 7 · dot-matrix motion and the workspace switch as LEDs ─────────\n   dot-motion.js: the conversation's dot field and the HUD rate meter. accepted-motion.js: the\n   LED number flip and the workspace mask's faces (number, name, mark). */\nhtml[data-acid-chrome=marathon] [data-acid-dots]{isolation:isolate}\nhtml[data-acid-chrome=marathon] .acid-dots-field{position:absolute;inset:0;z-index:-1;width:100%;height:100%;pointer-events:none}\nhtml[data-acid-chrome=marathon] .acid-hud-tokens{display:flex!important;align-items:flex-end;gap:8px}\nhtml[data-acid-chrome=marathon] .acid-hud-rate{display:block;width:72px;height:15px;margin-bottom:1px}\n/* LED flip: the edge clone shows the freshly lit rows in the workspace colour. */\nhtml[data-acid-chrome=marathon] .acid-masthead[data-acid-hud] .acid-context .acid-led-edge :is(.workspace-glyph,.workspace-digit,.acid-context-number){color:var(--acid-ws-context,var(--acid-lime))!important}\n/* Mask number: LED digits whose dot grows with the type and pops when a digit locks. */\n@property --led-r{syntax:'<length>';inherits:false;initial-value:0px}\nhtml[data-acid-chrome=marathon] .acid-led-digit{display:inline-block;font-style:normal;--led-r:0px;--led-dot:calc(var(--led-r) * var(--led-k,1));-webkit-mask:radial-gradient(circle at calc(var(--led-tile,8px) / 2) calc(var(--led-tile,8px) / 2),#000 var(--led-dot),transparent calc(var(--led-dot) + .6px)) 0 0/var(--led-tile,8px) var(--led-tile,8px);mask:radial-gradient(circle at calc(var(--led-tile,8px) / 2) calc(var(--led-tile,8px) / 2),#000 var(--led-dot),transparent calc(var(--led-dot) + .6px)) 0 0/var(--led-tile,8px) var(--led-tile,8px)}\nhtml[data-acid-chrome=marathon] .acid-led-digit[data-phase=scramble]{--led-r:1.5px;opacity:.75}\nhtml[data-acid-chrome=marathon] .acid-led-digit[data-phase=lock]{--led-r:2.4px;animation:acid-led-pop 90ms steps(2,end) both}\n@keyframes acid-led-pop{from{--led-r:3.6px}to{--led-r:2.4px}}\n/* Mask label: the name in display type one word per line, the code small beside it; letters decode out of the cipher. */\nhtml[data-acid-chrome=marathon] .acid-mask-label .acid-mask-line{display:block;white-space:nowrap}\nhtml[data-acid-chrome=marathon] .acid-mask-label .acid-mask-line.name{font:900 1em/1 var(--acid-display);letter-spacing:.02em}\nhtml[data-acid-chrome=marathon] .acid-mask-label .acid-mask-line.code{padding-block-start:.18em;font:700 .3em/1 var(--acid-mono);letter-spacing:.14em;opacity:.85}\nhtml[data-acid-chrome=marathon] .acid-mask-char{display:inline-block;font-style:normal;text-align:center;overflow:hidden;vertical-align:top}\nhtml[data-acid-chrome=marathon] .acid-mask-char.acid-mask-gap{inline-size:.35em}\nhtml[data-acid-chrome=marathon] .acid-mask-char[data-cipher]{font-family:'Acid Cipher',monospace!important;opacity:.7}\nhtml[data-acid-chrome=marathon] .acid-mask-char[data-lock]{animation:acid-mask-char-flash 70ms steps(1,end)}\n@keyframes acid-mask-char-flash{0%{color:#fff}}\n/* Mask mark: fills its column at a whole scale, under a locking reticle and a scan bar. */\nhtml[data-acid-chrome=marathon] .acid-mask-col[data-face=mark] .acid-ws-mark{transform:translate(-50%,-50%) scale(var(--mark-scale,2))!important}\nhtml[data-acid-chrome=marathon] .acid-mask-reticle{position:absolute;inset:0;pointer-events:none;color:var(--mask-ink)}\nhtml[data-acid-chrome=marathon] .acid-mask-corner{position:absolute;left:0;top:0;width:28px;height:28px;border:0 solid currentColor}\nhtml[data-acid-chrome=marathon] .acid-mask-corner.tl{border-width:3px 0 0 3px}\nhtml[data-acid-chrome=marathon] .acid-mask-corner.tr{border-width:3px 3px 0 0}\nhtml[data-acid-chrome=marathon] .acid-mask-corner.bl{border-width:0 0 3px 3px}\nhtml[data-acid-chrome=marathon] .acid-mask-corner.br{border-width:0 3px 3px 0}\nhtml[data-acid-chrome=marathon] .acid-mask-lock{position:absolute;left:0;top:0;translate:-100% 0;font:700 10px/1 var(--acid-mono);letter-spacing:.12em;white-space:nowrap}\nhtml[data-acid-chrome=marathon] .acid-mask-scan{position:absolute;left:0;top:0;height:3px;background:currentColor;opacity:0;box-shadow:0 0 0 1px var(--mask-c)}\n/* LED flip companions: the decoding copy of the name block and the scan bar over the mark. */\nhtml[data-acid-chrome=marathon] .acid-led-markscan{position:absolute;z-index:3;height:2px;background:var(--acid-ws-context,var(--acid-lime));box-shadow:0 0 0 1px rgba(11,12,13,.5);pointer-events:none}\n\n/* PAPER — the Marathon chrome in day mode (html[data-industrial-mode=day], set by client.js from the\n   host theme and the 画布 preference). Printed-poster logic: the day palette's surface is the stock,\n   its text is the ink, and the workspace colour is the only spot colour. The chrome tokens are\n   re-derived from the palette, so 配色 still drives everything, and paper/ink swap roles: the\n   inverted face that is white at night becomes an ink block with stock-coloured type.\n   Rules here only re-point tokens or replace values chrome.css, planar.css and sidebar-next.css\n   wrote for a dark ground. */\nhtml[data-acid-chrome=marathon][data-industrial-mode=day]{\n  --pp-stock:var(--acid-palette-surface,#F0F1E8);--pp-ink:var(--acid-palette-text,#111511);\n  --mf-ground:var(--pp-stock);\n  --mf-panel:color-mix(in oklab,var(--pp-stock) 55%,#fff);\n  --mf-raised:color-mix(in oklab,var(--pp-stock) 90%,var(--pp-ink));\n  --mf-deep:color-mix(in oklab,var(--pp-stock) 86%,var(--pp-ink));\n  --mf-card:color-mix(in oklab,var(--pp-stock) 94%,var(--pp-ink));\n  --mf-line:color-mix(in oklab,var(--pp-stock) 78%,var(--pp-ink));\n  --mf-line-2:color-mix(in oklab,var(--pp-stock) 58%,var(--pp-ink));\n  --mf-text:var(--pp-ink);--mf-muted:color-mix(in oklab,var(--pp-ink) 64%,var(--pp-stock));\n  --mf-paper:var(--pp-ink);--mf-ink:var(--pp-stock);\n  --mf-hatch:repeating-linear-gradient(-45deg,color-mix(in oklab,var(--pp-ink) 9%,transparent) 0 1px,transparent 1px 7px);\n  --mf-grid:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 23v11M22.5 28.5h11' stroke='%23111511' stroke-opacity='.18' stroke-width='1'/%3E%3C/svg%3E\");\n  --acid-next-bg:var(--mf-panel);--acid-next-fore:var(--pp-ink);--acid-next-block:var(--pp-stock);\n  --acid-next-line:color-mix(in oklab,var(--pp-ink) 30%,transparent);\n  --acid-next-idle:var(--mf-line);--acid-next-idle-ink:var(--mf-muted);\n  /* Effects that draw in \"white\" draw in ink on paper (read by createReasonCore). */\n  --acid-fx-light:var(--pp-ink);--acid-fx-dark:var(--pp-stock);--acid-fx-grey:var(--mf-muted);\n  color-scheme:light;\n}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .mP3x-q_centerCol{background-color:var(--mf-ground)}\n\n/* ── HUD: one stock slab ruled in ink. Figures are ink; the current workspace is a printed tint\n   with its colour band; the window keys are the only solid ink block, like a registration bar. */\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-masthead[data-acid-hud]{--hud-ground:var(--mf-panel);--hud-raised:var(--mf-raised);--hud-line:var(--mf-line-2);--hud-text:var(--pp-ink);--hud-muted:var(--mf-muted);border-bottom:2px solid var(--pp-ink)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-masthead[data-acid-hud] .acid-context{background:color-mix(in oklab,var(--mf-ws) 18%,var(--mf-panel))!important;box-shadow:inset 6px 0 0 var(--mf-ws)!important;border-right:1px solid var(--mf-line-2)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-masthead[data-acid-hud] .acid-window-controls{background:var(--pp-ink)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-masthead[data-acid-hud] .acid-window-controls button{color:var(--pp-stock)!important;border-bottom-color:color-mix(in oklab,var(--pp-stock) 25%,transparent)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-masthead[data-acid-hud] .acid-window-controls button:is(:hover,:focus-visible){background:var(--pp-stock)!important;color:var(--pp-ink)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-hud-op[data-state=attention] .acid-hud-op-text>span{color:var(--acid-ws-id-fore,#0B0C0D)!important}\n\n/* ── Rack: stock cards with a printed tint; the current workspace stays the full colour slab. */\nhtml[data-acid-chrome=marathon][data-industrial-acid][data-industrial-mode=day] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]){background:color-mix(in oklab,var(--acid-ws-id) 10%,var(--mf-card))!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid][data-industrial-mode=day] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip][data-acid-ws-status]:not([data-acid-ws-active]){background:color-mix(in oklab,var(--acid-ws-id) 22%,var(--mf-card))!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid][data-industrial-mode=day] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]) .acid-ws-mark{--mk-bg:color-mix(in oklab,var(--acid-ws-id) 22%,var(--mf-card))!important}\nhtml[data-acid-chrome=marathon][data-industrial-acid][data-industrial-mode=day] .mP3x-q_sidebarCol .GAkraW_groupSection[data-acid-ws-strip]:not([data-acid-ws-active]):not([data-acid-ws-status]) .acid-ws-mark{--mk-bg:var(--mf-card)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] [data-acid-ws-strip][data-acid-ws-active]:before{background:var(--pp-ink)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] [data-acid-ws-strip][data-acid-ws-active]:after{background:var(--pp-stock)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] :is([data-acid-ws-strip] .wnFoaW_projectRow,.acid-ws-command,.acid-drawer-handle,.acid-thin-expand):focus-visible{outline-color:var(--pp-ink)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-ws-command{border-color:var(--mf-line-2);color:var(--pp-ink)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-ws-command:hover{background:var(--pp-ink);color:var(--pp-stock)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-ws-command[aria-pressed=true]{color:var(--acid-ws-first-fore,#0B0C0D)}\n/* The drawer handle is the ink bar under the rack; its alert state keeps the hazard stripe. */\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-drawer-handle[data-state]:not([data-state=alert]){background:var(--pp-ink)!important;color:var(--pp-stock)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-drawer-handle[data-state]:not([data-state=alert]) :is(.acid-drawer-label,.acid-drawer-chevron){color:var(--pp-stock)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-drawer-meter>i{box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--pp-stock) 45%,transparent)}\n/* Thin rack: the status lines are printed in ink. */\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-thin-line[data-status=working]{background-image:repeating-linear-gradient(180deg,transparent 0 5px,color-mix(in oklab,var(--pp-ink) 75%,transparent) 5px 7px)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-thin-line[data-status=attention]{box-shadow:0 0 0 1px var(--pp-ink)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-thin-line[data-status=done]{box-shadow:inset 0 5px 0 var(--pp-ink)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-thin-expand:is(:hover,:focus-visible){outline-color:var(--pp-ink)}\n\n/* ── Composer: a white card ruled in ink with a hard offset shadow; send is the ink block. */\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .GRgSLq_card{background:color-mix(in oklab,var(--pp-stock) 25%,#fff)!important;border:1px solid var(--pp-ink)!important;box-shadow:4px 4px 0 var(--pp-ink)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .GRgSLq_card .GRgSLq_primary:hover{background:color-mix(in oklab,var(--pp-ink) 80%,#000)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .GRgSLq_card .acid-layered:not(.GRgSLq_primary){background:var(--mf-panel)!important;border-color:var(--mf-line-2)!important}\n\n/* ── Menus and dialogs: the item card on stock, its rows and footers one step darker. */\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-ws-fly-new:hover{background:color-mix(in oklab,var(--pp-ink) 80%,#000)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-ws-fly-row:hover .acid-ws-fly-time{color:var(--mf-muted)!important}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-cs-col+.acid-cs-col{background:var(--mf-deep)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] .acid-cs-swatch{box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--pp-ink) 25%,transparent)}\nhtml[data-acid-chrome=marathon][data-industrial-mode=day] :is(.acid-ws-flyout,[data-menu-material],.acid-dialog){box-shadow:4px 4px 0 var(--pp-ink)!important}\n\n/* ──────────────────────────────────────────────────────────────────────────────────────────\n   question-acid — the DSH question panel, drawn in the Marathon / Industrial Acid language.\n   Owned by this skin: it lives in its own source file (not inline in client.js) so the panel\n   can be tuned without touching the shell. build.cjs concatenates it last, so it wins ties.\n   Every rule is gated on html[data-industrial-acid], so the panel keeps the host's own styling\n   while the skin is off.\n   Matched only through stable hooks: [data-question-key], [data-option-row], [data-option-line],\n   [role], aria-checked, plus the host's CSS-module *suffixes* (`_card`, `_number`, `_checkbox`).\n   No `Prefix_local` token appears here, so the skin's module-hash rewrite leaves this file alone\n   and a DSH build change cannot silently point these rules at the wrong component.\n   ─────────────────────────────────────────────────────────────────────────────────────────── */\n\nhtml[data-industrial-acid] [data-question-key]{\n  --dsw-radius-xl:0px;\n  --dsw-radius-lg:0px;\n  --dsw-radius-md:0px;\n  --dsw-radius-sm:0px;\n  --dsw-radius-xs:0px;\n  --dsw-elevation-panel:none;\n  --dsw-alias-border-l2:var(--acid-rule);\n  --dsw-alias-interactive-bg-hover:transparent;\n}\n\n/* ── the slab ─────────────────────────────────────────────────────────────────────────────── */\nhtml[data-industrial-acid] [data-question-key] > section,\nhtml[data-industrial-acid] [data-question-key] > [class*=\"_card\"],\nhtml[data-industrial-acid] [data-question-key] > div{\n  border:1px solid var(--acid-rule);\n  border-radius:0;\n  box-shadow:6px 6px 0 rgb(0 0 0 / .38);\n  font-family:var(--acid-mono,'Cascadia Code',Consolas,monospace);\n}\n\n/* ── header: the eyebrow and the title read like a masthead ──────────────────────────────── */\nhtml[data-industrial-acid] [data-question-key] header{\n  border-bottom:1px solid var(--acid-rule);\n}\nhtml[data-industrial-acid] [data-question-key] header > div:first-child > div:first-child{\n  text-transform:uppercase;\n  letter-spacing:.16em;\n  font-family:var(--acid-mono,'Cascadia Code',Consolas,monospace);\n  font-size:10px;\n  color:var(--acid-ws-context,var(--acid-lime));\n}\nhtml[data-industrial-acid] [data-question-key] header h2{\n  font-family:var(--acid-mono,'Cascadia Code',Consolas,monospace);\n  font-weight:700;\n  letter-spacing:.035em;\n}\n\n/* ── options: framed rows, framed number, inverted selection ─────────────────────────────── */\n/* accepted-motion prepends a full-size overlay span (.acid-fx) into every button, so that\n   overlay — not the number — is the button's first span. Matching it with span:first-child\n   painted background:var(--acid-ws-context-fore) across the whole checked row and left only\n   the row's 1px accent border behind. Key off the host's own classes instead. */\nhtml[data-industrial-acid] [data-question-key] [data-option-row]{\n  border:1px solid var(--acid-rule);\n  border-radius:0;\n  transition:none;\n}\nhtml[data-industrial-acid] [data-question-key] [data-option-row]:hover{\n  background:color-mix(in srgb, var(--acid-ws-context,var(--acid-lime)) 12%, transparent);\n  border-color:color-mix(in srgb, var(--acid-ws-context,var(--acid-lime)) 38%, transparent);\n}\nhtml[data-industrial-acid] [data-question-key] [data-option-row]:has([aria-checked=\"true\"]){\n  background:var(--acid-ws-context,var(--acid-lime));\n  border-color:var(--acid-ws-context,var(--acid-lime));\n  color:var(--acid-ws-context-fore,var(--acid-ink));\n  box-shadow:inset 4px 0 0 var(--acid-ws-context-fore,var(--acid-ink));\n}\nhtml[data-industrial-acid] [data-question-key] [data-option-row]:has([aria-checked=\"true\"])::after{\n  content:'';\n  position:absolute;\n  top:0;\n  right:0;\n  border-top:9px solid var(--acid-ws-context-fore,var(--acid-ink));\n  border-left:9px solid transparent;\n}\nhtml[data-industrial-acid] [data-question-key] [aria-checked=\"true\"]{\n  --dsw-alias-label-primary:var(--acid-ws-context-fore,var(--acid-ink));\n  --dsw-alias-label-primary-foreground:var(--acid-ws-context,var(--acid-lime));\n  --dsw-alias-label-secondary:var(--acid-ws-context-fore,var(--acid-ink));\n  --dsw-alias-label-tertiary:var(--acid-ws-context-fore,var(--acid-ink));\n  --dsw-alias-label-caption:var(--acid-ws-context-fore,var(--acid-ink));\n  --dsw-alias-label-secondary-dimmed:var(--acid-ws-context-fore,var(--acid-ink));\n  color:var(--acid-ws-context-fore,var(--acid-ink));\n}\n\n/* the leading cell: numbered box for single select, square box for multi select */\nhtml[data-industrial-acid] [data-question-key] [data-option-row] [class*=\"_number\"],\nhtml[data-industrial-acid] [data-question-key] [class*=\"_checkbox\"]::before{\n  border:1px solid var(--acid-rule);\n  border-radius:0;\n  background:transparent;\n  color:var(--acid-ws-context,var(--acid-lime));\n  font-family:var(--acid-mono,'Cascadia Code',Consolas,monospace);\n  font-weight:700;\n  font-size:11px;\n}\nhtml[data-industrial-acid] [data-question-key] [data-option-row]:has([aria-checked=\"true\"]) [class*=\"_number\"],\nhtml[data-industrial-acid] [data-question-key] [data-option-row]:has([aria-checked=\"true\"]) [class*=\"_checkbox\"]::before{\n  background:var(--acid-ws-context-fore,var(--acid-ink));\n  border-color:var(--acid-ws-context-fore,var(--acid-ink));\n  color:var(--acid-ws-context,var(--acid-lime));\n}\nhtml[data-industrial-acid] [data-question-key] [class*=\"_checkbox\"]::before{\n  width:15px;\n  height:15px;\n}\n/* the tick is a 12px outline icon inside the 14px square; at this size its stroke reads a\n   touch thin, so a zero-offset shadow dilates the glyph without changing its geometry */\nhtml[data-industrial-acid] [data-question-key] [class*=\"_checkbox\"] > svg{\n  filter:drop-shadow(0 0 .5px currentColor);\n}\n\n/* the recommended badge loses its pill */\nhtml[data-industrial-acid] [data-question-key] [data-option-line] > :nth-child(2){\n  border:1px solid currentColor;\n  border-radius:0;\n  padding:0 4px;\n  font-family:var(--acid-mono,'Cascadia Code',Consolas,monospace);\n  font-size:9px;\n  letter-spacing:.14em;\n  text-transform:uppercase;\n}\n\n/* ── controls ────────────────────────────────────────────────────────────────────────────── */\nhtml[data-industrial-acid] [data-question-key] button{\n  border-radius:0;\n}\nhtml[data-industrial-acid] [data-question-key] button:focus-visible,\nhtml[data-industrial-acid] [data-question-key] [role=\"radio\"]:focus-visible,\nhtml[data-industrial-acid] [data-question-key] [role=\"checkbox\"]:focus-visible{\n  outline:2px solid var(--acid-ws-context,var(--acid-lime));\n  outline-offset:2px;\n}\nhtml[data-industrial-acid] [data-question-key] footer{\n  border-top:1px solid var(--acid-rule);\n}\nhtml[data-industrial-acid] [data-question-key] footer button{\n  font-family:var(--acid-mono,'Cascadia Code',Consolas,monospace);\n  letter-spacing:.06em;\n}\n";
    const MASTHEAD = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 828 142\">\n <defs><mask id=\"slices\"><rect width=\"828\" height=\"94\" fill=\"white\"/><path fill=\"black\" d=\"M0 37h828v5H0zM0 75h828v3H0zM185 0h4v94h-4zM395 0h4v94h-4zM710 0h4v94h-4z\"/></mask></defs>\n \n <g id=\"whale\" fill=\"currentColor\" fill-rule=\"evenodd\" mask=\"url(#slices)\">\n  <path data-letter=\"D\" d=\"M0 5h65l25 20v45L65 89H0V5Zm28 18v48h29l8-7V30l-8-7H28Z\"/>\n  <path data-letter=\"E\" d=\"M105 5h85v18h-57v14h46v18h-46v17h57v17h-85V5Z\"/>\n  <path data-letter=\"E\" d=\"M210 5h85v18h-57v14h46v18h-46v17h57v17h-85V5Z\"/>\n  <path data-letter=\"P\" d=\"M315 5h69l17 17v30l-17 15h-41v22h-28V5Zm28 18v27h28V23h-28Z\"/>\n  <path data-letter=\"S\" d=\"M438 5h69v18h-59v14h42l17 16v22l-15 14h-70V72h58V55h-43l-15-15V20l16-15Z\"/>\n  <path data-letter=\"E\" d=\"M527 5h85v18h-57v14h46v18h-46v17h57v17h-85V5Z\"/>\n  <path data-letter=\"E\" d=\"M632 5h85v18h-57v14h46v18h-46v17h57v17h-85V5Z\"/>\n  <path data-letter=\"K\" d=\"M737 5h28v32h12l23-32h28l-29 42 29 42h-29l-22-34h-12v34h-28V5Z\"/>\n </g>\n<text data-harness-letter=\"H\" x=\"0\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">H</text><text data-harness-letter=\"A\" x=\"115\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">A</text><text data-harness-letter=\"R\" x=\"230\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">R</text><text data-harness-letter=\"N\" x=\"345\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">N</text><text data-harness-letter=\"E\" x=\"460\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">E</text><text data-harness-letter=\"S\" x=\"575\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">S</text><text data-harness-letter=\"S\" x=\"690\" y=\"134\" font-family=\"Industrial GRID, sans-serif\" font-size=\"30\" fill=\"currentColor\">S</text></svg>\r\n";
    const SYMBOL = "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M4 18h53v8h12v13h12V21h11v35H76v15H25V60H10V47H4V18ZM19 31v16h13v11h27V47H46V31H19Z\"/><path d=\"M52 66h16v22H52V66ZM15 8h34v5H15V8ZM4 79h28v9H4v-9ZM74 5h18v11H74V5Z\"/></g>";
    
// CSS modules emit class names as `<hash>_<localName>`. The hash is derived from the module
// path inside one particular DSH build, so it changes between builds and platforms even when
// the version number is identical. The local name is stable, which makes it the only safe
// anchor for a skin that has to run on every build.
//
// The skin keeps readable tokens such as `wtg9ga_footArea` in source. Before use, each token is
// rewritten to the hash of the running build. A module is identified by the set of local names
// the skin relies on: a candidate must contain every one of them, and the smallest such
// candidate wins. Local names are far more distinctive together than alone, so this resolves
// without hardcoding any build-specific value.
//
// Class names are collected from the live DOM rather than from a stylesheet listing. That is
// also the only correct window: a selector can only match an element that is already mounted,
// so the moment a query runs, the real class name is in the DOM and can be discovered. When a
// module cannot be identified the original token is left untouched, which keeps the skin
// looking exactly as it does without this step.

// `<prefix>_<local>`, allowing a leading `_` and dashes inside either part.
const TOKEN = /(^|[^\w-])((?:_?[A-Za-z0-9][A-Za-z0-9_-]*?)_([a-z][A-Za-z0-9]*))(?=[^\w-]|$)/g;

function parseToken(token) {
  const split = token.lastIndexOf('_');
  if (split < 1) return null;
  return { prefix: token.slice(0, split), local: token.slice(split + 1) };
}

function tokensOf(source) {
  const byPrefix = new Map();
  for (const match of source.matchAll(TOKEN)) {
    const parsed = parseToken(match[2]);
    if (!parsed) continue;
    if (!byPrefix.has(parsed.prefix)) byPrefix.set(parsed.prefix, new Set());
    byPrefix.get(parsed.prefix).add(parsed.local);
  }
  return byPrefix;
}

// Every host stylesheet ships its complete CSS text as a <style> element, which lists all of a
// module's class names whether or not the matching component is mounted. That makes stylesheets
// the dependable source: the sidebar tree mounts long after the plugin starts, so reading the DOM
// alone yields a partial inventory and the layout comes out wrong until something re-triggers it.
function modulesFromStylesheets(doc, ownMark) {
  const byPrefix = new Map();
  const scan = text => {
    if (!text) return;
    // Greedy prefix: the class name splits at its LAST underscore, which is where the host puts
    // the boundary. A lazy pattern would cut `rh_gBW_assistantVioletBright` in the wrong place.
    for (const match of text.matchAll(/\.([A-Za-z0-9_-]+_[a-z][A-Za-z0-9]*)(?![\w-])/g)) {
      const parsed = parseToken(match[1]);
      if (!parsed) continue;
      if (!byPrefix.has(parsed.prefix)) byPrefix.set(parsed.prefix, new Set());
      byPrefix.get(parsed.prefix).add(parsed.local);
    }
  };
  for (const node of doc.querySelectorAll('style')) {
    if (ownMark && node.dataset?.plugin === ownMark) continue;
    scan(node.textContent);
  }
  return byPrefix;
}

// Group the class names actually present in the document by their CSS module prefix.
function modulesFromDom(doc) {
  const byPrefix = new Map();
  const add = name => {
    const parsed = parseToken(name);
    if (!parsed) return;
    if (!byPrefix.has(parsed.prefix)) byPrefix.set(parsed.prefix, new Set());
    byPrefix.get(parsed.prefix).add(parsed.local);
  };
  for (const element of doc.querySelectorAll('[class]')) {
    const value = element.getAttribute('class');
    if (!value) continue;
    for (const name of value.split(/\s+/)) if (name) add(name);
  }
  return byPrefix;
}

// Pick the host module that best explains an authored token set.
//
// Matching only on "contains every local name" is too loose for the tokens that carry a single
// reusable local: `.arrow`, `.span` and `.panel` exist in many modules, so the smallest superset
// can be an unrelated component and the rule then points at the wrong element. The redundancy of
// the signature is what makes it safe, so a single-name signature is only accepted when it
// identifies exactly one candidate. Ambiguous cases are left unresolved, which means the authored
// name stays in place and the rule simply does not match — a missing decoration rather than a
// rule applied to the wrong widget.
function resolvePrefix(locals, candidates) {
  let best = null;
  let matches = 0;
  for (const [prefix, names] of candidates) {
    let missing = false;
    for (const local of locals) if (!names.has(local)) { missing = true; break; }
    if (missing) continue;
    matches++;
    if (!best || names.size < best.size) best = { prefix, size: names.size };
  }
  if (!best) return null;
  // A one-name signature cannot tell different modules apart, regardless of their size.
  if (locals.size < 2 && matches > 1) return null;
  return best.prefix;
}

// Resolve as many skin prefixes as the document currently allows.
// Prefer the complete stylesheet inventory and fall back to the DOM when no host stylesheet is
// reachable (for example if the host switches to adopted stylesheets).
function modulesFromDocument(doc, ownMark) {
  const fromSheets = modulesFromStylesheets(doc, ownMark);
  if (fromSheets.size) return fromSheets;
  return modulesFromDom(doc);
}

function mapModules(css, candidates) {
  const mapping = new Map();
  const byPrefix = tokensOf(css);
  // Larger signatures first so the most specific module claims its hash first; ties are ordered
  // by name to keep the result identical across runs.
  const ordered = [...byPrefix].sort((a, b) => b[1].size - a[1].size || (a[0] < b[0] ? -1 : 1));
  for (const [prefix, locals] of ordered) {
    // The stylesheet only references a common local name for these components. Include the
    // other stable names used by the host so unrelated panels and arrows cannot win the match.
    const extra = prefix === 'OUqwTW' ? ['tabBody'] : prefix === '_0Fr0Ha' ? ['stepper', 'arrows'] : [];
    const signature = new Set([...locals, ...extra]);
    // SettingsRoot dropped the content wrapper in 0.2.2. Keep styling it on older builds.
    if (prefix === 'AnXs9G') signature.delete('content');
    // rc.2 moved the workspace fade and active state into the shared sidebar scroller.
    if (prefix === 'GAkraW') signature.delete('fade');
    if (prefix === 'wtg9ga') {
      for (const local of ['newSessionRow', 'panelActive', 'panelEntry', 'panelEntryActive', 'panelUnpin', 'scrollRegion', 'scrollArea', 'scrollFade']) signature.delete(local);
    }
    const hit = resolvePrefix(signature, candidates);
    if (hit) mapping.set(prefix, hit); // Unchanged hashes still count as resolved for first paint.
  }
  return mapping;
}

function rewrite(source, mapping) {
  if (!mapping.size) return source;
  return source.replace(TOKEN, (whole, before, token) => {
    const parsed = parseToken(token);
    if (!parsed) return whole;
    const next = mapping.get(parsed.prefix);
    if (!next || next === parsed.prefix) return whole;
    return before + next + '_' + parsed.local;
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TOKEN, parseToken, tokensOf, modulesFromDom, modulesFromStylesheets, modulesFromDocument, resolvePrefix, mapModules, rewrite };
}

    // The skin's stylesheet is authored against one build's module hashes. They differ between
    // DSH builds, so every token is rewritten to the hashes of the running build. Resolution
    // reads the live DOM: a selector can only match something already mounted, so the real class
    // names are guaranteed to be present by the time a query runs. When a module cannot be
    // identified the token is left alone, which looks exactly like the unpatched skin.
    // Only these decide the first paint. Every other module the skin touches belongs to a panel
    // that loads on demand (settings, plugin manager, deliverables), so waiting for it would
    // delay the skin indefinitely. Resolution is atomic per module, so a module that has not
    // loaded yet simply stays at its authored name and cannot half-apply.
    const authored = ["AnXs9G","GAkraW","GRgSLq","HOHHba","K5rwea","OUqwTW","RlGAzG","V7pFBG","WOwLGG","WgQWqa","ZNyiNW","_0Fr0Ha","_5Qcc8a","flL80G","haSm5q","kuvljq","mP3x-q","v01cdW","wnFoaW","wtg9ga"];
    const structural = ["GAkraW","GRgSLq","OUqwTW","RlGAzG","WOwLGG","mP3x-q","wnFoaW","wtg9ga"];
    let cssCache = null;
    // A partial mapping is the dangerous state, not an empty one: the grid could reflow around
    // components that are not yet styled. Painting waits for the structural modules, which is
    // the point where the layout is finally coherent. The wait is bounded: if one of them is
    // never published (a build that does not use that module at all), the skin would otherwise
    // never appear, so after a short grace period the best mapping available is used instead.
    let started = Date.now();
    const resolveStyles = () => {
      let mapping = new Map();
      let complete = false;
      try {
        const inventory = modulesFromDocument(document, ID);
        mapping = mapModules(CSS, inventory);
        complete = structural.every(prefix => mapping.has(prefix));
        if (!complete && mapping.size && Date.now() - started > 4000) complete = true;
      } catch { mapping = new Map(); }
      // Only reached after an invalidation, which itself only happens when a class name that was
      // never seen before appears. The rewrite cost is therefore paid a handful of times per
      // session instead of on every render.
      cssCache = { css: complete ? rewrite(CSS, mapping) : '', mapping, complete };
      return cssCache;
    };
    // Empty is a legitimate intermediate answer: the tree may not be mounted yet. It is cached
    // like any other result and refreshed once new class names appear (see the observer below).
    const currentMapping = () => cssCache ?? resolveStyles();
    const resolvedCss = () => currentMapping().css;
    // Inline query selectors such as `.wnFoaW_projectRow` use the same resolution. Rewriting a
    // selector with a partial mapping would point it at the wrong module, so it waits for the
    // complete set and otherwise falls back to the authored name.
    const moduleSelector = selector => {
      const { mapping, complete } = currentMapping();
      return complete && mapping.size ? rewrite(selector, mapping) : selector;
    };
    // classList checks take a bare class name rather than a selector, so they need their own
    // resolution. Without it the sidebar state machine never sees the classes it looks for, the
    // colour-strip layout never activates, and only the classic layout survives.
    const moduleClass = name => {
      const { mapping, complete } = currentMapping();
      const split = name.lastIndexOf('_');
      if (!complete || !mapping.size || split < 1) return name;
      const next = mapping.get(name.slice(0, split));
      return next ? next + name.slice(split) : name;
    };
    // Discard the cached resolution; the next read recomputes it from the current DOM.
    const invalidateModules = () => { cssCache = null; };
    const paintStyle = (style, palette) => {
      if (!style) return;
      const css = currentMapping().css + '\n' + palette;
      if (style.textContent === css) return;
      style.textContent = css;
    };

    function formatWorkspaceIndex(ordinal){
  if(!Number.isSafeInteger(ordinal)||ordinal<1)throw new RangeError('Workspace ordinal must be a positive safe integer.');
  return ordinal>999?'999＋':String(ordinal).padStart(3,'0');
}

let activeHeader;

function paintDigits(node,value){
  const fragment=document.createDocumentFragment();
  for(const character of value.slice(0,3)){
    const cell=document.createElement('span'),glyph=document.createElement('span');
    cell.className='workspace-digit';glyph.className='workspace-glyph';glyph.textContent=character;
    cell.append(glyph);fragment.append(cell);
  }
  if(value.length>3){const suffix=document.createElement('span');suffix.className='workspace-overflow';suffix.textContent='＋';fragment.append(suffix);}
  node.replaceChildren(fragment);
}

function cancelWorkspaceHeader(){
  activeAcceptedMotion?.cancelWorkspace();
  const current=activeHeader;activeHeader=undefined;
  if(!current)return;
  for(const animation of current.animations)animation.cancel();
  for(const node of current.overlays)node.remove();
  current.button.classList.remove('workspace-switching');
  delete current.button.dataset.switchDirection;
}

async function updateWorkspaceHeader(button,ordinal,name,motion='off'){
  const index=button.querySelector('#workspace-index'),label=button.querySelector('#workspace-name');
  if(Number(index.dataset.ordinal)===ordinal&&label.textContent===name)return;
  if(Number(index.dataset.ordinal)&&motion!=='off'&&activeAcceptedMotion)return activeAcceptedMotion.calibrateWorkspace(button,ordinal,name);
  cancelWorkspaceHeader();paintDigits(index,formatWorkspaceIndex(ordinal));index.dataset.ordinal=String(ordinal);label.textContent=name;
  button.setAttribute('aria-label',`切换工作区：${formatWorkspaceIndex(ordinal)} ${name}`);
}

    // The host owns state and text. These effects own only disposable visual layers.
let activeAcceptedMotion;
// Resolved per use: at module scope the app tree does not exist yet, so a frozen value here
// would silently disable composer decoration for the whole session.
const composerSelector=()=>moduleSelector('[data-composer-card=true],.RlGAzG_card');
const KEY_BUTTONS='.acid-masthead button,.acid-ws-command,.acid-drawer-handle,.acid-thin-expand,.acid-dialog button';
const ACCEPTED_MOTION = Object.freeze({hover:300,press:380,page:600,workspace:560,menu:500,dialog:600,composer:360,trace:500,signal:1200});
function acceptedDuration(kind, motion) { return motion === 'off' ? 0 : Math.round(ACCEPTED_MOTION[kind] * (motion === 'quiet' ? .3 : 1)); }
function nativeRightTrack(columns) { return Number(/minmax\(0px,\s*([\d.]+)px\)\s*$/.exec(columns)?.[1]??0); }
function compactRailColumns(columns) {
  const right=nativeRightTrack(columns);
  return `56px minmax(0px, 1fr) minmax(0px, min(${right}px, max(0px, calc(100% - 456px))))`;
}
const NEXT_SIDEBAR_WIDTH=113;
function nextSidebarRight(columns) {
  return `minmax(0px, min(${nativeRightTrack(columns)}px, max(0px, calc(100% - ${NEXT_SIDEBAR_WIDTH+400}px))))`;
}
function nextSidebarColumns(columns) {
  return `${NEXT_SIDEBAR_WIDTH}px minmax(0px, 1fr) ${nextSidebarRight(columns)}`;
}
function surfaceUnion(before,after,top=0) {
  const left=Math.min(before.left,after.left),right=Math.max(before.left+before.width,after.left+after.width);
  const y=Math.max(top,Math.min(before.top,after.top)),bottom=Math.max(before.top+before.height,after.top+after.height);
  return {left,top:y,width:Math.max(0,right-left),height:Math.max(0,bottom-y)};
}
function nativePaneKey(pane,panel) {
  const kind=pane.hasAttribute('data-dockkit-pane')?'pane':'float';
  return `${panel?.getAttribute('data-sidebar-right-session')??''}:${kind}:${pane.getAttribute('data-dockkit-'+kind)}`;
}

// Mask v3 (print slab). Columns per event: workspace 4, page and side panels 3, dialog 2, menus 1.
const MASK_COLUMNS=Object.freeze({workspace:4,page:3,columns:3,dialog:2,trace:1,menu:1,hover:1});
const MASK_TIMING=Object.freeze({4:{enter:150,hold:90,exit:180},3:{enter:120,hold:45,exit:135},2:{enter:75,hold:30,exit:105},1:{enter:60,hold:15,exit:90}});
const MASK_STAGGER=30,MASK_EASE='cubic-bezier(.7,0,.2,1)';
// [enters from, leaves towards]: the slab falls in and keeps going, so the new surface shows from the leading edge.
const MASK_SHUTTER=Object.freeze({'down-up':['inset(0 0 100% 0)','inset(100% 0 0 0)'],'left-right':['inset(0 100% 0 0)','inset(0 0 0 100%)'],'right-left':['inset(0 0 0 100%)','inset(0 100% 0 0)']});
const MASK_BARCODE='<svg class="acid-mask-barcode" viewBox="0 0 28 14" aria-hidden="true"><path d="M1 0v14M4 0v14M6 0v14M10 0v14M11 0v14M15 0v14M18 0v14M19 0v14M23 0v14M26 0v14" stroke="currentColor" stroke-width="1.4"/></svg>';
function maskText(value){return String(value??'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[ch]).slice(0,40);}
// info: {number, label, mark} — the workspace number for the colour column, the HUD line, and the
// workspace mark markup. Missing parts simply leave that column plain.
function maskFaces(cols,info={}){
  const colour={kind:'colour',html:cols===4&&info.number?`<b class="acid-mask-number">${maskText(info.number)}</b>`:''};
  const dither={kind:'dither',html:''};
  const hud={kind:'hud',html:`<span class="acid-mask-hud"><span class="acid-mask-plus"></span>${MASK_BARCODE}<span class="acid-mask-label">${maskText(info.label||'SIGNAL')}</span></span>`};
  const mark={kind:'mark',html:`${info.mark||''}<span class="acid-mask-plus"></span>`};
  return [colour,dither,hud,mark].slice(0,cols);
}
// ── Marathon chrome: the workspace switch as LEDs ───────────────────────────────────────────────
// Everything here works on real nodes (the actual digits, the actual mark) through CSS masks, so the
// last frame is the unmasked node itself and nothing snaps when the mask is dropped.
const LED_TILE=6,LED_DOT=1.6,LED_FULL=4.7;
function chromeMarathon(){return globalThis.document?.documentElement?.dataset?.acidChrome==='marathon';}
function ledDots(r,tile=LED_TILE){return `radial-gradient(circle at ${tile/2}px ${tile/2}px, #000 ${r}px, transparent ${r+.6}px)`;}
function ledLerp(a,b,k){return a+(b-a)*Math.max(0,Math.min(1,k));}
function setLedMask(el,layers){
  if(!el)return;
  if(!layers){for(const p of ['maskImage','maskSize','maskRepeat','maskComposite'])el.style[p]='';return;}
  el.style.maskImage=layers.map(l=>l[0]).join(',');el.style.maskSize=layers.map(l=>l[1]).join(',');
  el.style.maskRepeat=layers.map(l=>l[2]).join(',');el.style.maskComposite=layers.map(()=>'intersect').join(',');
}
// Type is fitted to its column: set at 100 px, measured, scaled to the room.
function fitType(el,maxW,maxH){
  el.style.fontSize='100px';const r=el.getBoundingClientRect();if(!r.width||!r.height)return 0;
  const size=Math.max(12,Math.floor(100*Math.min(maxW/r.width,maxH/r.height)));el.style.fontSize=size+'px';return size;
}
// The faces printed on the workspace mask (full motion: column 1 covered 150 ms, column 4 at
// 240 ms, reveal 330 ms). NUMBER fills its column in LED dots; each digit flickers through two wrong
// digits and locks with a pop (110–290). LABEL is the name, one word per vertical line, plus the
// code, fitted to the column; letters decode out of the Acid Cipher script (130–310). MARK fills
// the last column at the largest whole scale; corner brackets close in and lock (110–240), its
// pixels assemble in a fixed shuffle (140–290), a scan bar runs down it (290–400).
function dressWorkspaceMask(current,columns,pace){
  const at=(ms,fn)=>current.at(ms*pace,fn),PAD=24;
  const numberCol=columns.find(c=>c.dataset.face==='colour'),number=numberCol?.querySelector('.acid-mask-number'),text=number?.textContent||'';
  if(number){
    number.textContent='';
    [...text].forEach((ch,k)=>{
      const digit=document.createElement('i');digit.className='acid-led-digit';digit.textContent=/\d/.test(ch)?String((Number(ch)+3)%10):ch;number.append(digit);
      const start=110+k*55;
      at(start,()=>{digit.dataset.phase='scramble';});
      at(start+30,()=>{if(/\d/.test(ch))digit.textContent=String((Number(ch)+7)%10);});
      at(start+60,()=>{digit.textContent=ch;digit.dataset.phase='lock';});
    });
    const size=fitType(number,numberCol.clientWidth-PAD*2,numberCol.clientHeight-56-PAD);
    number.style.bottom=PAD+'px';
    const tile=Math.max(8,Math.round(size/26));number.style.setProperty('--led-tile',tile+'px');number.style.setProperty('--led-k',String(tile/8));
  }
  const hud=columns.find(c=>c.dataset.face==='hud'),label=hud?.querySelector('.acid-mask-label');
  if(label){
    const [code,...rest]=label.textContent.split(' · '),name=rest.join(' · ');label.textContent='';
    const letters=[];
    const line=(value,kind)=>{
      const row=document.createElement('span');row.className='acid-mask-line '+kind;
      // A space inside an inline-block collapses to nothing, so it becomes a fixed gap.
      for(const c of value){const s=document.createElement('i');s.className=c===' '?'acid-mask-char acid-mask-gap':'acid-mask-char';s.textContent=c===' '?' ':c;row.append(s);if(c!==' ')letters.push(s);}
      label.append(row);
    };
    // One vertical line per word: shorter lines let the name grow into the column's width.
    if(name)for(const word of name.split(/\s+/).filter(Boolean))line(word,'name');
    line(code,'code');
    const cw=hud.clientWidth,ch=hud.clientHeight,bar=hud.querySelector('.acid-mask-barcode'),barH=Math.round((cw-PAD*2)*.2);
    if(bar){bar.setAttribute('preserveAspectRatio','none');Object.assign(bar.style,{left:PAD+'px',top:'34px',width:(cw-PAD*2)+'px',height:barH+'px'});}
    Object.assign(label.style,{maxHeight:'none',overflow:'visible',bottom:PAD+'px'});
    fitType(label,cw-PAD*2,ch-(34+barH+PAD)-PAD);
    // Fix each letter's advance at its decoded size, so the line keeps its length while the wider
    // cipher shows; then the letters wait in cipher for their turn.
    for(const s of letters){s.style.inlineSize=s.getBoundingClientRect().height+'px';s.dataset.cipher='';}
    letters.forEach((s,i)=>at(130+(i/Math.max(1,letters.length-1))*180,()=>{delete s.dataset.cipher;s.dataset.lock='';}));
  }
  const column=columns.find(c=>c.dataset.face==='mark'),mark=column?.querySelector('.acid-ws-mark');
  if(!column||!mark)return;
  const cw=column.clientWidth,ch=column.clientHeight,scale=Math.max(2,Math.floor(Math.min((cw-56)/34,(ch*.72)/40)));
  column.style.setProperty('--mark-scale',String(scale));
  // State frames are drawn 3 grid units outside the 34×40 box, so the lock targets the box plus that.
  const box=mark.getBoundingClientRect(),cr=column.getBoundingClientRect(),out=3*scale;
  const mx=box.left-cr.left-out,my=box.top-cr.top-out,mw=box.width+out*2,mh=box.height+out*2;
  let seed=[...(text||'0')].reduce((a,c)=>a*31+c.charCodeAt(0),7)>>>0;
  const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const parts=[...mark.querySelectorAll('.acid-ws-mark-svg > *')].map(node=>({node,key:rnd()})).sort((a,b)=>a.key-b.key);
  parts.forEach(({node},i)=>current.animate(node,[{opacity:0},{opacity:0,offset:.999},{opacity:1}],(140+(i/Math.max(1,parts.length-1))*150)*pace,0,'linear'));
  mark.querySelectorAll(':scope > :not(.acid-ws-mark-body)').forEach(extra=>current.animate(extra,[{visibility:'hidden'},{visibility:'hidden',offset:.999},{visibility:'visible'}],400*pace,0,'linear'));
  const reticle=current.temp('acid-mask-reticle',column),G=22,L=28;
  for(const [name,x0,y0,x1,y1] of [['tl',10,10,mx-G,my-G],['tr',cw-L-10,10,mx+mw+G-L,my-G],['bl',10,ch-L-10,mx-G,my+mh+G-L],['br',cw-L-10,ch-L-10,mx+mw+G-L,my+mh+G-L]]){
    const corner=current.temp('acid-mask-corner '+name,reticle);
    current.animate(corner,[{transform:`translate(${x0}px,${y0}px)`},{transform:`translate(${x1}px,${y1}px)`}],130*pace,110*pace,'steps(4,end)');
  }
  const lock=current.temp('acid-mask-lock',reticle);lock.textContent=`WS ${text} // LOCK`;lock.style.transform=`translate(${mx+mw}px,${my+mh+G-6}px)`;
  current.animate(lock,[{opacity:0},{opacity:0,offset:.999},{opacity:1}],250*pace,0,'linear');
  const scan=current.temp('acid-mask-scan',reticle);scan.style.width=mw+'px';
  current.animate(scan,[{transform:`translate(${mx}px,${my}px)`,opacity:1},{transform:`translate(${mx}px,${my+mh}px)`,opacity:1},{transform:`translate(${mx}px,${my+mh}px)`,opacity:0}],110*pace,290*pace,'linear');
}

function createAcceptedMotionController(getMotion) {
  const runs = new Set(), surfaces = new WeakMap(), buttonRuns = new WeakMap();
  const buttons = new Set(), composers = new Set(), statuses = new Map(), panels = new Map();
  const shellSurfaces=new Map(),dockBodies=new Map(),railFrames=new Map();
  const controller = new AbortController(), ease = 'cubic-bezier(.2,.78,.25,1)';
  const panelSelector = moduleSelector('.acid-model-popover,.acid-dialog[open],.AnXs9G_panel,[data-trigger-menu],.haSm5q_details,[role="dialog"]:not(.acid-dialog)');
  let disposed = false, pendingStage, routeRun, workspaceRun, navigationFrame, observedFrame;
  const geometryObserver=new MutationObserver(()=>scanShellSurfaces());
  const localRouteSelector=moduleSelector('.Dc7zOa_tab,[data-row-key^="session:"][role="treeitem"]');

  function run(owner, duration, done = () => {}) {
    const current = { owner, animations:[], nodes:[], timers:[], ended:false, done,
      finish(commit=true) {
        if(current.ended)return;current.ended=true;
        for(const timer of current.timers)clearTimeout(timer);
        for(const animation of current.animations)animation.cancel();
        for(const node of current.nodes)node.remove();
        runs.delete(current);if(commit)done();
      },
      animate(node, frames, time, delay=0, easing=ease) {
        if(!node?.animate)return;
        const animation=node.animate(frames,{duration:Math.max(1,time),delay,easing,fill:'both'});
        animation.finished.catch(()=>{});current.animations.push(animation);return animation;
      },
      at(delay, callback) { current.timers.push(setTimeout(()=>{if(!current.ended)callback();},delay)); },
      temp(className, parent=owner) {
        const node=document.createElement('span');node.className=className;node.dataset.acidMotionOwned='';node.setAttribute('aria-hidden','true');
        parent.append(node);current.nodes.push(node);return node;
      }
    };
    runs.add(current);current.at(duration,()=>{if(current.finishDeferred)return;current.finish();});return current;
  }
  function excluded(node) { return node?.closest?.('[data-acid-motion-owned],.acid-fx'); }
  // Mask v3, the print slab: the shutter stays, but every column is printed from the one workspace
  // colour (solid + number, 1-bit dither, ink HUD with registration, barcode and destination, the
  // workspace mark). Bigger events get more columns. Columns fall in a 30ms wave and keep falling
  // away, so content shows from the leading edge instead of waiting for a retreat.
  function mask(node, {mode='open',kind='menu',direction='down-up',done=()=>{},info={},persist=false}={}) {
    const previous=surfaces.get(node);previous?.finish(false);
    const motion=getMotion();
    if(!node||motion==='off'||disposed){done();return;}
    const quiet=motion==='quiet',cols=quiet?1:(MASK_COLUMNS[kind]??1),pace=MASK_TIMING[cols],scale=quiet?.6:1;
    const enter=Math.round(pace.enter*scale),hold=Math.round(pace.hold*scale),exit=Math.round(pace.exit*scale),stagger=quiet?0:MASK_STAGGER;
    const coveredAt=enter+(cols-1)*stagger,revealAt=coveredAt+hold,duration=revealAt+exit+(cols-1)*stagger;
    const startedAt=performance.now();
    // A completed close leaves the node clipped and hidden; a persistent surface is reused, so clear
    // that leftover state before its next open/close.
    if(node.dataset.acidMaskPhase==='complete'){node.style.clipPath='';node.style.visibility='';}
    const original={clip:node.style.clipPath,positioned:node.classList.contains('acid-mask-positioned')};
    if(getComputedStyle(node).position==='static')node.classList.add('acid-mask-positioned');
    const current=run(node,duration,()=>{
      // A completed close keeps the node clipped and invisible until React unmounts it: restoring
      // the original clip here left the surface visible for the frame between finish() and the
      // component's state update, which read as a flash on close.
      if(mode==='close'&&!persist){node.style.clipPath=(MASK_SHUTTER[direction]??MASK_SHUTTER['down-up'])[1];node.style.visibility='hidden';}
      else{node.style.clipPath=original.clip;node.style.visibility='';}
      if(!original.positioned)node.classList.remove('acid-mask-positioned');
      node.dataset.acidMaskPhase='complete';delete node.dataset.acidClosing;surfaces.delete(node);done();
    });
    current.restore=()=>{node.style.clipPath=original.clip;node.style.visibility='';if(!original.positioned)node.classList.remove('acid-mask-positioned');delete node.dataset.acidClosing;};
    const end=current.finish;current.finish=(commit=true)=>{if(current.ended)return;if(!commit)current.restore();end(commit);};
    current.mustCommit=mode==='close';current.coveredAt=coveredAt;
    if(mode==='close'&&panels.has(node))panels.get(node).suppressClose=true;
    surfaces.set(node,current);node.dataset.acidMaskDirection=direction;node.dataset.acidMaskPhase='cover';
    if(mode==='close')node.dataset.acidClosing='true';
    const sheet=current.temp('acid-approved-mask');sheet.dataset.cols=String(cols);sheet.dataset.kind=kind;
    const [from,to]=MASK_SHUTTER[direction]??MASK_SHUTTER['down-up'];
    const columns=maskFaces(cols,info).map(face=>{const column=current.temp('acid-mask-col',sheet);column.dataset.face=face.kind;column.innerHTML=face.html;return column;});
    if(kind==='workspace'&&chromeMarathon())dressWorkspaceMask(current,columns,quiet?.5:1);
    // Horizontal shutters run from the edge they enter at, so the wave starts on that side.
    const order=direction==='right-left'?[...columns].reverse():columns;
    order.forEach((column,i)=>current.animate(column,[{clipPath:from},{clipPath:'inset(0)'}],enter,i*stagger,MASK_EASE));
    if(mode==='open')current.animate(node,[{clipPath:from},{clipPath:'inset(0)'}],coveredAt,0,MASK_EASE);
    current.at(coveredAt,()=>{node.dataset.acidMaskPhase='covered';});
    current.at(revealAt,()=>{
      node.dataset.acidMaskPhase='reveal';
      // Issue #17: a long task can delay this callback past its deadline, so the reveal animation
      // is created only to be cancelled by the run timer in the same batch. Give the exit the
      // frames it never got by re-arming the finish instead of letting it fire immediately.
      if(performance.now()-startedAt>revealAt+16){
        current.finishDeferred=true;
        current.at(exit+(cols-1)*stagger+32,()=>current.finish());
      }
      // one-frame tear on the ink column as the slab leaves
      const hud=columns.find(column=>column.dataset.face==='hud')?.querySelector?.('.acid-mask-hud');
      if(hud)current.animate(hud,[{transform:'none'},{transform:'translateX(5px)',offset:.34},{transform:'translateX(-3px)',offset:.67},{transform:'none'}],60,0,'steps(1,end)');
      order.forEach((column,i)=>current.animate(column,[{clipPath:'inset(0)'},{clipPath:to}],exit,i*stagger,MASK_EASE));
      if(mode==='close')current.animate(node,[{clipPath:'inset(0)'},{clipPath:to}],exit+(cols-1)*stagger,0,MASK_EASE);
    });
    return current;
  }
  function snapshot(node) {
    if(!node?.cloneNode)return;
    const rect=node.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const clone=node.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.inert=true;
    const originals=[node,...node.querySelectorAll('*')],copies=[clone,...clone.querySelectorAll('*')];
    const scrolls=originals.flatMap((element,i)=>element.scrollTop||element.scrollLeft?[{node:copies[i],top:element.scrollTop,left:element.scrollLeft}]:[]);
    // A snapshot must not start another browser/terminal session in an iframe.
    for(const iframe of clone.querySelectorAll('iframe')){iframe.removeAttribute('src');iframe.removeAttribute('srcdoc');}
    const originalCanvases=node.querySelectorAll('canvas'),copyCanvases=clone.querySelectorAll('canvas');
    originalCanvases.forEach((canvas,i)=>{try{copyCanvases[i]?.getContext('2d')?.drawImage(canvas,0,0);}catch{/* Keep the other snapshot layers if a canvas cannot be read. */}});
    for(const element of [clone,...clone.querySelectorAll('[id],[data-slot],.acid-fx,[data-acid-motion-owned]')]) {
      element.removeAttribute('id');element.removeAttribute('data-slot');
      if(element!==clone&&element.matches('.acid-fx,[data-acid-motion-owned]'))element.remove();
    }
    return {clone,rect,display:getComputedStyle(node).display,time:performance.now(),scrolls};
  }
  function proxy(captured,kind,mode='close',bounds=captured?.rect,direction='down-up',info={}) {
    if(!captured||getMotion()==='off'||disposed)return;
    const holder=document.createElement('div');holder.className='acid-transition-proxy';holder.dataset.acidMotionOwned='';
    holder.setAttribute('aria-hidden','true');holder.inert=true;
    Object.assign(holder.style,{left:bounds.left+'px',top:bounds.top+'px',width:bounds.width+'px',height:bounds.height+'px'});
    const clone=captured.clone;clone.removeAttribute('open');
    Object.assign(clone.style,{position:'absolute',inset:'auto',left:captured.rect.left-bounds.left+'px',top:captured.rect.top-bounds.top+'px',width:captured.rect.width+'px',height:captured.rect.height+'px',margin:'0',maxHeight:'none',display:captured.display,clipPath:'none',visibility:'visible'});
    holder.append(clone);document.body.append(holder);
    for(const scroll of captured.scrolls??[]){scroll.node.scrollTop=scroll.top;scroll.node.scrollLeft=scroll.left;}
    const current=mask(holder,{mode,kind,direction,info,done:()=>holder.remove()});
    if(current)current.nodes.push(holder);else holder.remove();return current;
  }
  function swapSurface(record,node,label,direction='down-up') {
    record.run?.finish(false);
    const captured=record.captured;
    if(captured&&performance.now()-captured.time<2000){
      const next=node?.getBoundingClientRect()??captured.rect;
      const top=document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom??0;
      record.run=proxy(captured,'page','swap',surfaceUnion(captured.rect,next,top),direction);
      record.run?.at(record.run.coveredAt,()=>captured.clone.remove());
    }else if(node)record.run=mask(node,{mode:'swap',kind:'page',direction});
    if(record.run)record.run.owner.dataset.transition=label;
    record.captured=undefined;
  }
  function syncCompactRail(frame) {
    // NEXT: the narrow strip sidebar keeps the native right panel track.
    const properties={'--acid-next-columns':nextSidebarColumns(frame.style.gridTemplateColumns),'--acid-next-right':nextSidebarRight(frame.style.gridTemplateColumns)};
    if(document.documentElement?.hasAttribute('data-windows-titlebar')){properties['--acid-rail-columns']=compactRailColumns(frame.style.gridTemplateColumns);properties['--acid-rail-right-width']=nativeRightTrack(frame.style.gridTemplateColumns)+'px';}
    if(!railFrames.has(frame))railFrames.set(frame,Object.keys(properties).map(name=>({name,value:frame.style.getPropertyValue(name),priority:frame.style.getPropertyPriority(name)})));
    for(const[name,value]of Object.entries(properties))if(frame.style.getPropertyValue(name)!==value)frame.style.setProperty(name,value);
  }
  function scanShellSurfaces() {
    const frame=document.querySelector(moduleSelector('.mP3x-q_frame'));if(!frame)return;
    if(observedFrame!==frame){geometryObserver.disconnect();geometryObserver.observe(frame,{attributes:true,attributeFilter:['style']});observedFrame=frame;}
    syncCompactRail(frame);
    let geometryDirection;
    const sidebar=frame.querySelector(moduleSelector('.mP3x-q_sidebarCol'));
    if(sidebar){
      const state=frame.hasAttribute('data-sidebar-collapsed')?'rail':'wide',previous=shellSurfaces.get(sidebar);
      // NEXT strips / thin lines animate their own fold (railMorph); they never take the mask.
      const folding=/^(next|thin)$/.test(document.documentElement.getAttribute('data-acid-sidebar')??'');
      if(previous&&previous.state!==state){previous.state=state;
        if(folding){previous.run?.finish(false);previous.captured=undefined;if(pendingStage?.shell)pendingStage=undefined;}
        else{swapSurface(previous,sidebar,'sidebar-'+state,'left-right');geometryDirection='left-right';}}
      else if(!previous)shellSurfaces.set(sidebar,{state});
    }
    const changedPanels=new Set(),visiblePanels=new Set();
    for(const panel of document.querySelectorAll('[data-sidebar-right-panel]')){
      if(excluded(panel))continue;
      const open=panel.hasAttribute('data-sidebar-right-open')&&!panel.closest('[hidden]');
      const state=open?panel.dataset.sidebarRightPanel:'closed',previous=shellSurfaces.get(panel);
      if(open)visiblePanels.add(panel);
      if(!previous){shellSurfaces.set(panel,{state});if(open){mask(panel,{kind:'page',direction:'right-left'});changedPanels.add(panel);}}
      else if(previous.state!==state){
        previous.state=state;swapSurface(previous,open?panel:null,'rightbar-'+state,'right-left');changedPanels.add(panel);geometryDirection='right-left';
      }
    }
    for(const pane of document.querySelectorAll('[data-dockkit-pane],[data-dockkit-float]')){
      if(excluded(pane))continue;const panel=pane.closest('[data-sidebar-right-panel]');
      if(panel&&!visiblePanels.has(panel)||pane.closest('[hidden],[aria-hidden="true"]'))continue;
      const body=[...pane.querySelectorAll(moduleSelector('.OUqwTW_tabBody'))].find(node=>!node.closest('[hidden],[aria-hidden="true"]')&&node.getBoundingClientRect().height>0);
      if(!body)continue;
      // DockKit remounts the pane element when its active content changes.
      // The native pane id remains stable; retain its pre-click snapshot.
      const key=nativePaneKey(pane,panel),tab=body.dataset.sidebarRightTab,previous=dockBodies.get(key),direction=panel?'right-left':'down-up';
      if(previous){previous.pane=pane;previous.body=body;}
      if(previous&&previous.tab!==tab){previous.tab=tab;previous.body=body;if(!changedPanels.has(panel))swapSurface(previous,body,'preview-tab',direction);}
      else if(!previous){dockBodies.set(key,{pane,tab,body});if(!changedPanels.has(panel))mask(body,{kind:'page',direction});}
    }
    for(const[node,record]of shellSurfaces)if(!node.isConnected){record.run?.finish(false);shellSurfaces.delete(node);}
    for(const[key,record]of dockBodies)if(!record.pane.isConnected){record.run?.finish(false);dockBodies.delete(key);}
    if(geometryDirection&&pendingStage&&!frame.hasAttribute('data-dragging'))revealStage('columns',geometryDirection);
  }
  function captureShellSurfaces() {
    // Off never draws the clone. Proxy already returns immediately; skipping the copy avoids the stall.
    if(getMotion()==='off')return;
    for(const[node,record]of shellSurfaces)if(record.state!=='closed')record.captured=snapshot(node);
    for(const record of dockBodies.values())record.captured=snapshot(record.body);
  }
  function shellGeometryTarget(target) {
    return target.closest?.('.acid-sidebar-toggle,[data-sidebar-right-expand],[data-sidebar-right-toggle],[data-sidebar-right-mode],button[aria-label^="在侧边栏"]');
  }
  function captureStage(shell=false) {
    // A stage snapshot only feeds the old-page proxy. Motion off drops it, including one captured earlier.
    if(getMotion()==='off'){pendingStage=undefined;return;}
    pendingStage=snapshot(document.querySelector(shell?moduleSelector('.mP3x-q_frame'):moduleSelector('.mP3x-q_centerCol')));
    if(pendingStage)pendingStage.shell=shell;
  }
  function revealStage(kind='page',direction='down-up',info={}) {
    routeRun?.finish(false);
    const maskKind=kind==='workspace'?'workspace':'page';
    const stage=document.querySelector(moduleSelector('.mP3x-q_centerCol'));if(!stage||getMotion()==='off'||disposed)return;
    if(pendingStage&&performance.now()-pendingStage.time<2000) {
      const captured=pendingStage;pendingStage=null;
      // The old surface remains visible until the cover is complete; the host
      // switches underneath it immediately, without intercepting its action.
      const top=document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom??0;
      const bounds=captured.shell?surfaceUnion(captured.rect,stage.getBoundingClientRect(),top):captured.rect;
      routeRun=proxy(captured,maskKind,'swap',bounds,direction,info);
      routeRun?.at(routeRun.coveredAt,()=>captured.clone.remove());
    } else routeRun=mask(stage,{mode:'swap',kind:maskKind,direction,info});
    if(routeRun)routeRun.owner.dataset.transition=kind;
  }
  // Eager work is the class only: a write with no style read, so a batch never interleaves reads
  // and writes. The overlay layer, and the one style read it needs, are created when a button is
  // actually hovered or pressed; hover effects are gated on key buttons anyway.
  function markButton(button) {
    if(buttons.has(button))return true;
    if(excluded(button)||button.closest('[role="menuitem"],[data-menu-material]'))return false;
    button.classList.add('acid-layered');buttons.add(button);
    return true;
  }
  function ensureLayer(button) {
    if(button.querySelector(':scope > .acid-fx'))return true;
    if(getComputedStyle(button).position==='static')button.classList.add('acid-layer-positioned');
    const layer=document.createElement('span');layer.className='acid-fx';layer.setAttribute('aria-hidden','true');
    layer.innerHTML='<i class="acid-hover-corner tl"></i><i class="acid-hover-corner tr"></i><i class="acid-hover-corner bl"></i><i class="acid-hover-corner br"></i><i class="acid-hover-line"></i><i class="acid-press-fill"></i><i class="acid-press-outline"></i>';
    button.prepend(layer);
    return true;
  }
  function decorateButton(button) {
    return markButton(button)&&ensureLayer(button);
  }
  // Hover belongs to the keys that matter (masthead, rail commands, drawer, dialogs, composer); the
  // corners snap in two steps and CSS holds them while hovered. A press is one short flash.
  function keyButton(button){return !!button.closest?.(`${KEY_BUTTONS},${composerSelector()}`);}
  function feedback(button, kind='press') {
    if(button.disabled||getMotion()==='off'||disposed||!decorateButton(button))return;
    if(kind==='hover'&&!keyButton(button))return;
    buttonRuns.get(button)?.finish(false);
    const duration=Math.round((kind==='hover'?120:160)*(getMotion()==='quiet'?.6:1));
    const current=run(button,duration);buttonRuns.set(button,current);
    button.dataset.acidFeedback=kind;
    if(kind==='hover') {
      button.dataset.acidKey='';
      button.querySelectorAll(':scope > .acid-fx .acid-hover-corner').forEach(corner=>current.animate(corner,[{opacity:0,transform:'scale(1.4)'},{opacity:1,transform:'none'}],duration,0,'steps(2,end)'));
    } else current.animate(button.querySelector('.acid-press-fill'),[{opacity:.85},{opacity:.85,offset:.4},{opacity:0}],duration,0,'linear');
  }
  function decorateComposer(node) {
    if(excluded(node)||composers.has(node))return;composers.add(node);node.classList.add('acid-accepted-composer');
    const layer=document.createElement('span');layer.className='acid-composer-fx';layer.dataset.acidMotionOwned='';layer.setAttribute('aria-hidden','true');
    layer.innerHTML='<i class="acid-hover-corner tl"></i><i class="acid-hover-corner tr"></i><i class="acid-hover-corner bl"></i><i class="acid-hover-corner br"></i><i class="acid-composer-line top"></i><i class="acid-composer-line bottom"></i><i class="acid-composer-lamp"></i>';
    node.append(layer);
  }
  function focusComposer(node) {
    decorateComposer(node);node.classList.add('acid-composer-focused');
    surfaces.get(node)?.finish(false);if(getMotion()==='off')return;
    const duration=acceptedDuration('composer',getMotion()),current=run(node,duration);surfaces.set(node,current);
    node.querySelectorAll(':scope > .acid-composer-fx .acid-hover-corner').forEach((corner,i)=>current.animate(corner,[
      {opacity:0,transform:`translate(${i%2?6:-6}px,${i>1?6:-6}px)`},{opacity:1,transform:'none'}],duration));
    node.querySelectorAll(':scope > .acid-composer-fx .acid-composer-line').forEach(line=>current.animate(line,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],duration));
    current.animate(node.querySelector('.acid-composer-lamp'),[{opacity:.15,transform:'scale(.65)'},{opacity:1,transform:'scale(1)'}],duration*.65,duration*.2);
  }
  function signal(node) {
    if(excluded(node)||!node.textContent.trim())return;
    const text=[...node.childNodes].filter(child=>!child.classList?.contains('acid-signal-queue')).map(child=>child.textContent).join('');
    const previous=statuses.get(node);if(previous?.text===text)return;previous?.run?.finish(false);
    const duration=acceptedDuration('signal',getMotion());if(!duration){statuses.set(node,{text});return;}
    const current=run(node,duration),queue=current.temp('acid-signal-queue');queue.innerHTML='<i></i><i></i><i></i><i></i>';
    [...queue.children].forEach((dot,i)=>current.animate(dot,[{opacity:.15},{opacity:1,offset:.4},{opacity:.3,offset:.75},{opacity:1}],getMotion()==='quiet'?90:300,i*(getMotion()==='quiet'?50:170),'linear'));
    statuses.set(node,{text,run:current});
  }
  function panelKind(node) { return node.matches(moduleSelector('.haSm5q_details'))?'trace':node.matches(moduleSelector('.acid-dialog,.AnXs9G_panel,dialog'))?'dialog':'menu'; }
  // One traversal per call: the button and composer selector lists are joined, so a large added
  // subtree is walked once instead of twice. The exclusion test runs on the root only — a subtree
  // that belongs to one of our own layers is marked at its top, so re-checking every descendant
  // would only add a `closest()` walk up the tree per node.
  function prepare(root) {
    if(!root||root.nodeType!==1)return;
    if(excluded(root))return;
    // Class only, for every button: a write with no style read. Any read forces a whole-document
    // recalc, and a streaming turn delivers batches far faster than that recalc can complete.
    if(root.matches('button'))markButton(root);
    if(root.matches(composerSelector()))decorateComposer(root);
    for(const node of root.querySelectorAll('button,'+composerSelector())){
      if(node.localName==='button')markButton(node);else decorateComposer(node);
    }
  }
  function scanPanels() {
    scanShellSurfaces();
    const present=new Set();
    for(const node of document.querySelectorAll(panelSelector)) {
      if(excluded(node))continue;const rect=node.getBoundingClientRect();
      if(!rect.width||!rect.height||getComputedStyle(node).visibility==='hidden')continue;present.add(node);
      if(!panels.has(node)){panels.set(node,{kind:panelKind(node),captured:snapshot(node)});mask(node,{kind:panelKind(node)});}
    }
    for(const[node,record]of panels)if(!present.has(node)) {
      panels.delete(node);const current=surfaces.get(node),closing=current&&node.dataset.acidClosing;
      current?.finish(false);
      if(!closing&&!record.suppressClose&&record.captured&&performance.now()-record.captured.time<2000)proxy(record.captured,record.kind);
    }
    for(const node of document.querySelectorAll('[role="status"],[role="alert"]'))signal(node);
    for(const node of statuses.keys())if(!node.isConnected)statuses.delete(node);
    for(const node of buttons)if(!node.isConnected)buttons.delete(node);
    for(const node of composers)if(!node.isConnected)composers.delete(node);
  }
  function capturePanels(event) {
    if(getMotion()==='off')return;
    if(event.type==='pointerdown'||event.key==='Escape'||event.key==='Enter'||event.key===' ')captureShellSurfaces();
    for(const[node,record]of panels) {
      if(event.type==='keydown'&&event.key!=='Escape')continue;
      if(event.type==='pointerdown'&&!event.target.closest?.('button')&&node.contains(event.target))continue;
      record.captured=snapshot(node);
    }
  }
  function cancel() {
    if(navigationFrame!==undefined){cancelAnimationFrame(navigationFrame);navigationFrame=undefined;}
    cancelWorkspaceHeader();for(const current of [...runs])current.finish(!disposed&&current.mustCommit);
    routeRun=undefined;pendingStage=undefined;
    for(const record of [...shellSurfaces.values(),...dockBodies.values()])record.captured=undefined;
  }
  // Set while a cancelled run fades out; the next flip drops it immediately so the old clones
  // cannot overlap the new number, name and path.
  let pendingCancelFinish = null;
  function cancelWorkspace() {
    const run = workspaceRun;
    workspaceRun = undefined;
    if (!run) return;
    // A rapid second switch used to tear the clones down instantly, which read as the card
    // vanishing without an exit. Fade the temporary nodes for 120 ms, then drop the run.
    let finished = false;
    const finish = () => { if (!finished) { finished = true; if (pendingCancelFinish === finish) pendingCancelFinish = null; run.finish(); } };
    pendingCancelFinish = finish;
    for (const node of run.nodes || []) { try { node.animate?.([{ opacity: '1' }, { opacity: '0' }], { duration: 120, fill: 'forwards' }); } catch {} }
    if (typeof setTimeout === 'function') setTimeout(finish, 120); else finish();
  }
  // Marathon chrome replaces the digit roll with an LED flip, scored against the workspace mask:
  // 0–14 % the old number breaks into dots · 11–43 % the scan line wipes them left → right ·
  // 43–84 % the new number lights row by row, the leading rows in the workspace colour ·
  // 84–100 % the dots grow until they touch, which is exactly the unmasked glyph.
  function ledWorkspace(button,index,label,ordinal,name,duration){
    pendingCancelFinish?.();pendingCancelFinish=null;
    // Defensive sweep: if any previous run leaked its clones, drop them before placing a new set so
    // the top card can never show two numbers, names or paths at once.
    for(const stale of button.querySelectorAll('.acid-led-clone,.acid-led-detail,.acid-workspace-scan'))stale.remove();
    const counter=index.closest('.workspace-counter')||index,before=counter.cloneNode(true),value=formatWorkspaceIndex(ordinal);
    paintDigits(index,value);index.dataset.ordinal=String(ordinal);label.textContent=name;
    button.setAttribute('aria-label',`切换工作区：${value} ${name}`);index.dataset.calibration='led';
    if(!duration)return;
    let frame=0,tick=0;
    const detail=button.querySelector('.workspace-detail');
    const clear=()=>{cancelAnimationFrame(frame);setLedMask(counter,null);if(detail)detail.style.opacity='';};
    const current=run(index,duration,clear);workspaceRun=current;
    const place=clone=>{
      clone.classList.add('acid-led-clone');clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
      clone.setAttribute('aria-hidden','true');clone.dataset.acidMotionOwned='';
      Object.assign(clone.style,{position:'absolute',left:counter.offsetLeft+'px',top:counter.offsetTop+'px',width:counter.offsetWidth+'px',height:counter.offsetHeight+'px',margin:'0',pointerEvents:'none',zIndex:'2'});
      button.append(clone);current.nodes.push(clone);return clone;
    };
    const old=place(before),edge=place(counter.cloneNode(true));edge.classList.add('acid-led-edge');
    const scan=current.temp('acid-workspace-scan',button);
    Object.assign(scan.style,{left:counter.offsetLeft+'px',top:counter.offsetTop+'px',bottom:'auto',height:counter.offsetHeight+'px',opacity:'0'});
    // Name and path decode letter by letter, the tag stamps. React owns parts of the original block,
    // so the work happens on a clone laid over it; the original is hidden until the clone is done,
    // and both lay out identically, so the hand-back is invisible. Both texts are monospaced, so the
    // random letters shown before each one locks take exactly its width — nothing reflows.
    const decoders=[];
    if(detail){
      const copy=detail.cloneNode(true);copy.classList.add('acid-led-detail');copy.setAttribute('aria-hidden','true');copy.dataset.acidMotionOwned='';
      // The copy keeps #workspace-name: the name's type is keyed on that id. It comes after the
      // original in the DOM, so every lookup still finds the original.
      // Placed from client rects, not offset*: those round to whole pixels, and a fraction of a pixel
      // is enough to change the text's antialiasing at the hand-back.
      const at=detail.getBoundingClientRect(),own=button.getBoundingClientRect();
      Object.assign(copy.style,{position:'absolute',left:(at.left-own.left-button.clientLeft)+'px',top:(at.top-own.top-button.clientTop)+'px',width:at.width+'px',height:at.height+'px',margin:'0',pointerEvents:'none',zIndex:'2'});
      button.append(copy);current.nodes.push(copy);detail.style.opacity='0';
      const decode=(el,from,span)=>{
        if(!el)return;const text=el.textContent;el.textContent='';
        decoders.push({el,text,from,span,cells:[...text].map(ch=>{const cell=document.createElement('span');cell.textContent=ch;el.append(cell);return {cell,ch};})});
      };
      decode(copy.querySelector('.acid-context-title'),.30,.45);
      decode(copy.querySelector('.acid-context-path'),.45,.40);
      const tag=copy.querySelector('.acid-meta');
      if(tag)current.animate(tag,[{filter:'invert(1)'},{filter:'invert(1)',offset:.5},{filter:'none'}],duration*.14,duration*.05,'steps(1,end)');
    }
    // The mark assembles in a fixed shuffle, then a scan bar runs down it; state extras come last.
    const mark=button.querySelector('.acid-context-mark .acid-ws-mark');
    if(mark){
      let seed=(ordinal*2654435761)>>>0;const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
      const parts=[...mark.querySelectorAll('.acid-ws-mark-svg > *')].map(node=>({node,key:rnd()})).sort((a,b)=>a.key-b.key);
      parts.forEach(({node},i)=>current.animate(node,[{opacity:0},{opacity:0,offset:.999},{opacity:1}],duration*(.40+(i/Math.max(1,parts.length-1))*.35),0,'linear'));
      mark.querySelectorAll(':scope > :not(.acid-ws-mark-body)').forEach(extra=>current.animate(extra,[{visibility:'hidden'},{visibility:'hidden',offset:.999},{visibility:'visible'}],duration*.9,0,'linear'));
      const box=mark.getBoundingClientRect(),own=button.getBoundingClientRect(),sweep=current.temp('acid-led-markscan',button);
      Object.assign(sweep.style,{left:(box.left-own.left-3)+'px',top:(box.top-own.top)+'px',width:(box.width+6)+'px'});
      current.animate(sweep,[{opacity:0,transform:'translateY(0)'},{opacity:1,transform:'translateY(0)',offset:.05},{opacity:1,transform:`translateY(${box.height}px)`,offset:.95},{opacity:0,transform:`translateY(${box.height}px)`}],duration*.18,duration*.75,'linear');
    }
    const GLYPHS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const t0=performance.now(),T=LED_TILE;
    // The counter does not move during the flip, so its box is read once instead of once per
    // frame — an offsetWidth after a mask write is a forced synchronous layout.
    const w=counter.offsetWidth,h=counter.offsetHeight;
    // Re-writing a mask re-rasterizes it. Most frames change only one of the three layers, and
    // through the 43–84 % stretch the radius is constant, so identical writes are skipped.
    const painted={old:'',counter:'',edge:''};
    const stamp=value=>Math.round(value*10)/10;
    const draw=()=>{
      if(current.ended){clear();return;}
      const k=(performance.now()-t0)/duration,wipe=ledLerp(0,w,(k-.11)/.32);
      if(k<.43){
        const radius=ledLerp(LED_FULL,LED_DOT,k/.14),key=stamp(radius)+'|'+stamp(wipe);
        if(painted.old!==key){
          painted.old=key;
          setLedMask(old,[[ledDots(radius),`${T}px ${T}px`,'repeat'],[`linear-gradient(to right, transparent ${wipe}px, #000 ${wipe}px)`,'100% 100%','no-repeat']]);
        }
      }else old.style.visibility='hidden';
      scan.style.transform=`translateX(${wipe}px)`;scan.style.opacity=k>.09&&k<.45?'1':'0';
      if(k>=1){clear();return;}
      tick++;
      for(const d of decoders)if(!d.done&&k>=d.from+d.span){d.el.textContent=d.text;d.done=true;}
      // Letters wait in cipher, then lock one by one. A frame now writes a handful of glyphs
      // instead of rewriting every unresolved character, and visibility is only touched on change.
      for(const {from,span,cells,done} of decoders)if(!done)cells.forEach((entry,i)=>{
        const {cell,ch}=entry,lock=from+(cells.length>1?i/(cells.length-1):0)*span,visible=k>=lock-.08;
        if(entry.hidden!==!visible){entry.hidden=!visible;cell.style.visibility=visible?'':'hidden';}
        if(!visible)return;
        if(k<lock&&ch.trim()){
          if(tick>=(entry.next??0)){entry.next=tick+2+(i%4);cell.textContent=GLYPHS[Math.floor(Math.random()*GLYPHS.length)];}
        }else if(!entry.locked||cell.textContent!==ch){entry.locked=true;cell.textContent=ch;}
      });
      const row=k<.43?0:Math.floor(ledLerp(0,h+T,(k-.43)/.41)/T)*T,r=k<.84?LED_DOT:ledLerp(LED_DOT,LED_FULL,(k-.84)/.16);
      const counterKey=stamp(r)+'|'+row;
      if(painted.counter!==counterKey){
        painted.counter=counterKey;
        setLedMask(counter,[[ledDots(r),`${T}px ${T}px`,'repeat'],[`linear-gradient(to bottom, #000 ${row}px, transparent ${row}px)`,'100% 100%','no-repeat']]);
      }
      if(k>=.43&&k<.9){
        edge.style.visibility='';
        if(painted.edge!==String(row)){
          painted.edge=String(row);
          setLedMask(edge,[[ledDots(LED_DOT),`${T}px ${T}px`,'repeat'],[`linear-gradient(to bottom, transparent ${row-T*2}px, #000 ${row-T*2}px, #000 ${row}px, transparent ${row}px)`,'100% 100%','no-repeat']]);
        }
      }
      else edge.style.visibility='hidden';
      frame=requestAnimationFrame(draw);
    };
    draw();return current;
  }
  function calibrateWorkspace(button,ordinal,name) {
    cancelWorkspace();const index=button.querySelector('#workspace-index'),label=button.querySelector('#workspace-name');
    if(chromeMarathon())return ledWorkspace(button,index,label,ordinal,name,acceptedDuration('workspace',getMotion()));
    const previous=index.textContent,value=formatWorkspaceIndex(ordinal);paintDigits(index,value);index.dataset.ordinal=String(ordinal);label.textContent=name;
    button.setAttribute('aria-label',`切换工作区：${value} ${name}`);index.dataset.calibration='scan-digits-only';
    const duration=acceptedDuration('workspace',getMotion());if(!duration)return;
    const current=run(index,duration);workspaceRun=current;
    const scanner=current.temp('acid-workspace-scan',index);
    current.animate(scanner,[{left:'-5%',opacity:0},{opacity:1,offset:.1},{left:'102%',opacity:1,offset:.9},{left:'102%',opacity:0}],duration*.31,0,'linear');
    index.querySelectorAll('.workspace-digit').forEach((cell,i)=>{
      const glyph=cell.querySelector('.workspace-glyph'),old=current.temp('acid-digit-old',cell);old.textContent=previous[i]||'0';
      const calibration=current.temp('acid-digit-calibration',cell);calibration.textContent=String((Number(value[i])+7)%10);
      const delay=duration*(.28+i*.035);
      current.animate(calibration,[{opacity:0},{opacity:1,offset:.02},{opacity:1,offset:.72},{opacity:0}],duration*.28,delay);
      current.at(delay+duration*.15,()=>{calibration.textContent=String((Number(value[i])+3)%10);});
      current.animate(old,[{transform:'none'},{transform:'translateY(-110%)'}],duration*.48,delay);
      current.animate(glyph,[{transform:'translateY(110%)'},{transform:'none'}],duration*.53,delay);
    });return current;
  }
  prepare(document.body);scanPanels();
  // Scan in the mutation callback. The callback already sees the DOM after the records, and a
  // panel is found by a document query, not by how deep or how far along it sits in the added tree.
  // Decoration stays synchronous (it must land before the frame is painted) but is deduplicated: a
  // batch is collapsed to its outermost nodes, because a node inside another added node is already
  // covered by that node's own query. Streaming a long answer used to scan the same subtree once
  // per record, which is what made `prepare` the most expensive function in a recorded session
  // (37.7 s of JavaScript time).
  const observer=new MutationObserver(records=>{
    // Collapse the batch without comparing every pair: a node is covered when one of its ancestors
    // also arrived in the same batch. `contains()` over every earlier node was O(n^2) and could
    // block the main thread for a long batch.
    const batch=new Set();
    for(const record of records)for(const node of record.addedNodes||[]){
      if(node.nodeType===1&&node.isConnected)batch.add(node);
    }
    const added=[];
    for(const node of batch){
      let parent=node.parentNode,covered=false;
      while(parent){if(batch.has(parent)){covered=true;break;}parent=parent.parentNode;}
      if(!covered)added.push(node);
    }
    for(const node of added)if(node.isConnected)prepare(node);
    scanPanels();
  });
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['open','hidden','aria-expanded','aria-selected','aria-hidden','class','data-state','data-sidebar-collapsed','data-sidebar-right-open','data-sidebar-right-panel']});
  document.addEventListener('pointerover',event=>{const button=event.target.closest('button');if(button&&!excluded(button)&&!button.contains(event.relatedTarget))feedback(button,'hover');},{signal:controller.signal});
  document.addEventListener('pointerdown',event=>{
    capturePanels(event);const button=event.target.closest('button');
    if(button&&!excluded(button)&&event.button===0)feedback(button);
    if(button?.matches(moduleSelector('.wtg9ga_panelRow,.wtg9ga_newSession,.acid-brand-home,.acid-workspace-option,.Dc7zOa_tab,[data-row-key]'))||button?.closest(moduleSelector('[data-slot="sidebar.workspaces"],.wtg9ga_settingsArea')))captureStage();
    const route=event.target.closest(localRouteSelector);
    if(route&&route.getAttribute('aria-selected')!=='true'&&event.button===0)captureStage();
    if(shellGeometryTarget(event.target)&&event.button===0)captureStage(true);
  },{capture:true,signal:controller.signal});
  document.addEventListener('keydown',event=>{
    capturePanels(event);if(['Enter',' '].includes(event.key)&&(event.target.closest?.('button')||event.target.closest?.(localRouteSelector)))captureStage(!!shellGeometryTarget(event.target));
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='b'){captureShellSurfaces();captureStage(true);}
    if((event.ctrlKey||event.metaKey)&&event.target.closest?.('[data-sidebar-right-panel]')){captureShellSurfaces();captureStage(true);}
  },{capture:true,signal:controller.signal});
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(button&&!excluded(button)&&event.detail===0)feedback(button);
    if(pendingStage&&event.target.closest(localRouteSelector)){
      if(navigationFrame!==undefined)cancelAnimationFrame(navigationFrame);
      // Native React navigation commits first. Workspace/panel transitions may
      // already have consumed this snapshot; only cover a remaining local route.
      navigationFrame=requestAnimationFrame(()=>{navigationFrame=undefined;if(pendingStage)revealStage('page');});
    }
  },{signal:controller.signal});
  document.addEventListener('focusin',event=>{const card=event.target.closest(composerSelector());if(card&&event.target.matches('[data-composer-input=true],textarea,[contenteditable=true],[contenteditable=""]'))focusComposer(card);},{signal:controller.signal});
  document.addEventListener('focusout',event=>{const card=event.target.closest(composerSelector());if(card&&!card.contains(event.relatedTarget))card.classList.remove('acid-composer-focused');},{signal:controller.signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();},{signal:controller.signal});
  const api={revealStage,captureStage,cancel,cancelWorkspace,calibrateWorkspace,mask,
    closeSurface(node,done,kind='menu',persist=false){if(node?.dataset.acidClosing)return;return mask(node,{mode:'close',kind,done,persist});},
    reopenSurface(node){surfaces.get(node)?.finish(false);return mask(node,{kind:panelKind(node)});},
    dispose(){disposed=true;controller.abort();observer.disconnect();geometryObserver.disconnect();cancel();
      for(const button of buttons){button.querySelector(':scope > .acid-fx')?.remove();button.classList.remove('acid-layered','acid-layer-positioned');delete button.dataset.acidFeedback;}
      for(const composer of composers){composer.querySelector(':scope > .acid-composer-fx')?.remove();composer.classList.remove('acid-accepted-composer','acid-composer-focused');}
      for(const[frame,properties]of railFrames)for(const previous of properties){if(previous.value)frame.style.setProperty(previous.name,previous.value,previous.priority);else frame.style.removeProperty(previous.name);}
      railFrames.clear();shellSurfaces.clear();dockBodies.clear();
      buttons.clear();composers.clear();panels.clear();statuses.clear();if(activeAcceptedMotion===api)activeAcceptedMotion=undefined;
    }};
  activeAcceptedMotion=api;return api;
}

// The native command menu is bottom-anchored; reserve both headers above it.
function installComposerMenuClearance(){
  const key='--acid-composer-menu-height',owned=new Map();let frame=0;
  const release=(node,previous)=>{if(previous.value)node.style.setProperty(key,previous.value,previous.priority);else node.style.removeProperty(key);};
  function sync(){
    const menus=new Set(document.querySelectorAll(moduleSelector(':is(.RlGAzG_card,[data-composer-card=true]) [data-trigger-menu]')));
    for(const[node,previous]of owned)if(!menus.has(node)){release(node,previous);owned.delete(node);}
    for(const menu of menus){
      if(!owned.has(menu))owned.set(menu,{value:menu.style.getPropertyValue(key),priority:menu.style.getPropertyPriority(key)});
      const masthead=document.querySelector('.acid-masthead')?.getBoundingClientRect();
      const header=menu.closest(moduleSelector('.Dc7zOa_root'))?.querySelector(moduleSelector('.Dc7zOa_header'))?.getBoundingClientRect();
      const top=Math.max(12,masthead?.bottom??0,header?.height?header.bottom:0);
      const height=Math.max(0,Math.min(400,menu.getBoundingClientRect().bottom-top-8));
      menu.style.setProperty(key,`${height}px`);
    }
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;sync();});};
  const observer=new MutationObserver(schedule);observer.observe(document.body,{subtree:true,childList:true});
  window.addEventListener('resize',schedule);window.addEventListener('scroll',schedule,true);sync();
  return()=>{observer.disconnect();window.removeEventListener('resize',schedule);window.removeEventListener('scroll',schedule,true);if(frame)cancelAnimationFrame(frame);for(const[node,previous]of owned)release(node,previous);owned.clear();};
}

function installSkinMotion(getMotion){return createAcceptedMotionController(getMotion);}

// Classic rows carry the number and, when the palette dialog was used, the colour picked for that
// workspace. The default identity palette is deliberately not painted: ten saturated bars would
// fight the monochrome sheet, so an unpicked workspace keeps the ink it always had.
function syncWorkspaceOrdinals(items,numbers,colors){
  const ordinals=new Map(items.map((workspace,i)=>[String(workspace.workspaceId),formatWorkspaceIndex(numbers?.[String(workspace.workspaceId)]??i+1)]));
  for(const row of document.querySelectorAll('[data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]')){
    const id=row.dataset.rowKey.slice(10),index=ordinals.get(id);
    if(index)row.setAttribute('data-acid-ordinal',index);else row.removeAttribute('data-acid-ordinal');
    const color=typeof normalizeHex==='function'?normalizeHex(colors?.[id],null):null;
    if(color){row.style.setProperty('--acid-ws-id',color);row.setAttribute('data-acid-ws-color','');}
    else if(row.hasAttribute('data-acid-ws-color')){row.removeAttribute('data-acid-ws-color');row.style.removeProperty('--acid-ws-id');}
  }
}

// Dot-matrix motion (Marathon chrome). Quiet until something happens; every effect is tied to a
// real event, never to a timer:
//   FIELD  a 14 px dot matrix hidden under the conversation's "+" grid, offset 6 px so every fourth
//          dot sits on a cross. Sending pushes a ring out of the composer; text arriving in the
//          conversation leaves a trail at the writing point; a session finishing sweeps a scan band.
//   RATE   a 24×5 dot meter beside today's tokens in the HUD, fed by how fast text arrives.
// Motion 'full' runs both, 'quiet' keeps the meter only, 'off' (or reduced motion) runs nothing.
// Frames are requested only while some dot is still lit.
const DOT_PITCH=14,DOT_OFFSET=6,DOT_SIZE=2,GRID_CROSS=56,GRID_FIRST=20;
const dotAt=i=>i*DOT_PITCH+DOT_OFFSET;
const RATE_COLS=24,RATE_ROWS=5,RATE_PITCH=3,RATE_TICK=90;
// Characters per second mapped onto the meter's five rows (log scale: a trickle still shows).
function dotRateLevel(charsPerSecond){return Math.max(0,Math.min(1,Math.log10(1+Math.max(0,charsPerSecond))/Math.log10(1+600)));}
function dotStageRoot(){return document.querySelector('[data-phase]:has([data-composer-card])');}
function runningSessions(snapshot){let n=0;for(const status of snapshot?.values?.()??[])if(status?.running===true)n++;return n;}

// The ring lights the cells whose distance falls in (r − band, r + .35 band). Each row resolves
// the x span that can hold the annulus, so the loop visits the ring instead of the whole grid and
// only hits pay for a square root. Exported for the numeric-equivalence test.
function dotRingEnergy(energy,cols,rows,wave,r,band,fade){
  const outer=r+band*.35,inner=r-band;
  if(outer<=0)return;
  const outer2=outer*outer,inner2=inner>0?inner*inner:0;
  for(let y=0;y<rows;y++){
    const dy=dotAt(y)-wave.y,dy2=dy*dy;
    if(dy2>=outer2)continue;
    const xOut=Math.sqrt(outer2-dy2);
    const x0=Math.max(0,Math.ceil((wave.x-xOut-DOT_OFFSET)/DOT_PITCH));
    const x1=Math.min(cols-1,Math.floor((wave.x+xOut-DOT_OFFSET)/DOT_PITCH));
    for(let x=x0;x<=x1;x++){
      const d2=(dotAt(x)-wave.x)**2+dy2;
      if(d2<=inner2||d2>=outer2)continue;
      const d=Math.sqrt(d2)-r,k=y*cols+x,v=(1-Math.abs(d)/band)*fade;
      if(v>energy[k])energy[k]=v;
    }
  }
}
function createDotMotion({getMotion,statusSource}){
  // Without a canvas, observers or frames (a test sandbox, an old host) the skin still loads; the
  // dots simply stay off.
  const probe=typeof document!=='undefined'?document.createElement?.('canvas'):null;
  if(!probe?.getContext||typeof MutationObserver!=='function'||typeof ResizeObserver!=='function'||typeof requestAnimationFrame!=='function')
    return {attachRate(){},dispose(){}};
  const allowed=kind=>{const m=getMotion();return m!=='off'&&(m==='full'||kind!=='field');};
  // The workspace colour only changes on a switch, but the field asks for it several times a
  // frame: read it on a short lease instead of going through the style system on every pass.
  let rgb=null,rgbAt=-1/0;
  const wsRgb=()=>{
    const now=performance.now();
    if(rgb&&now-rgbAt<500)return rgb;
    const rootStyle=getComputedStyle(document.documentElement);
    const value=rootStyle.getPropertyValue('--acid-ws-context').trim()||rootStyle.getPropertyValue('--acid-lime').trim()||'#C5FA31';
    const n=parseInt(value.replace('#','').slice(0,6),16);
    rgb=Number.isNaN(n)?[197,250,49]:[n>>16&255,n>>8&255,n&255];rgbAt=now;return rgb;
  };
  /* FIELD */
  const field=document.createElement('canvas');field.className='acid-dots-field';field.setAttribute('aria-hidden','true');field.dataset.acidMotionOwned='';
  const fctx=field.getContext('2d');
  let root=null,cols=0,rows=0,fw=0,fh=0,energy=new Float32Array(0);
  const waves=[];let head=null,incoming=0,lastText=null;
  const at=i=>i*DOT_PITCH+DOT_OFFSET;
  const resize=()=>{
    if(!root)return;const r=root.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
    fw=r.width;fh=r.height;field.width=Math.round(fw*dpr);field.height=Math.round(fh*dpr);fctx?.setTransform(dpr,0,0,dpr,0,0);
    // A resize or zoom can leave the canvas partially stale: wipe it and forget the old box.
    if(fctx)fctx.clearRect(0,0,fw,fh);dirty=null;
    cols=Math.ceil(fw/DOT_PITCH);rows=Math.ceil(fh/DOT_PITCH);energy=new Float32Array(cols*rows);
  };
  const sizeObserver=new ResizeObserver(resize);
  // The writing point and the arrival rate come from the conversation's own DOM: text nodes added
  // or grown outside the composer.
  const textObserver=new MutationObserver(records=>{
    for(const record of records){
      const target=record.target;
      if(target.nodeType===1&&target.closest?.('[data-composer-card],[data-acid-motion-owned]'))continue;
      if(target.parentElement?.closest?.('[data-composer-card],[data-acid-motion-owned]'))continue;
      if(record.type==='characterData'){const grown=(target.data?.length??0)-(record.oldValue?.length??0);if(grown>0){incoming+=grown;lastText=target;}}
      else for(const node of record.addedNodes){const length=node.textContent?.length??0;if(length){incoming+=length;lastText=node.nodeType===3?node:node.lastChild&&node.lastChild.nodeType===3?node.lastChild:node;}}
    }
    if(incoming)kick();
  });
  function attach(){
    const next=dotStageRoot();
    if(next===root)return root;
    textObserver.disconnect();sizeObserver.disconnect();
    if(root)delete root.dataset.acidDots;
    root=next;
    if(!root){field.remove();return null;}
    root.dataset.acidDots='';root.prepend(field);sizeObserver.observe(root);resize();
    textObserver.observe(root,{subtree:true,childList:true,characterData:true,characterDataOldValue:true});
    return root;
  }
  // Re-attach only when the stage actually went away. Querying the document with :has() once a
  // second is the most expensive selector in the file and bought nothing while the root stayed put.
  const rootTimer=setInterval(()=>{if(getMotion()==='off')return;if(root&&root.isConnected)return;attach();},1000);
  const local=rect=>{const b=root.getBoundingClientRect();return {x:rect.left-b.left,y:rect.top-b.top,w:rect.width,h:rect.height};};
  function ring(){
    if(!allowed('field')||!attach())return;
    const card=root.querySelector('[data-composer-card]');if(!card)return;
    const p=local(card.getBoundingClientRect());waves.push({kind:'ring',x:p.x+p.w/2,y:p.y,t0:performance.now()});kick();
  }
  function scan(){if(!allowed('field')||!attach())return;waves.push({kind:'scan',t0:performance.now()});kick();}
  function writingPoint(){
    if(!lastText?.isConnected||!root?.contains(lastText))return null;
    try{
      let rect;
      if(lastText.nodeType===3){const range=document.createRange();const len=lastText.data.length;range.setStart(lastText,Math.max(0,len-1));range.setEnd(lastText,len);rect=range.getBoundingClientRect();}
      else rect=lastText.getBoundingClientRect();
      return rect&&(rect.width||rect.height)?local(rect):null;
    }catch{return null;}
  }
  function feed(now){
    for(let i=waves.length-1;i>=0;i--){
      const w=waves[i],t=(now-w.t0)/1000;
      if(w.kind==='ring'){
        const r=t*900,band=46;if(r>Math.hypot(fw,fh)){waves.splice(i,1);continue;}
        dotRingEnergy(energy,cols,rows,w,r,band,1-t*.45);
      }else{
        const yPos=t*1100-40;if(yPos>fh+40){waves.splice(i,1);continue;}
        for(let y=0;y<rows;y++){const d=Math.abs(at(y)-yPos);if(d<34)for(let x=0;x<cols;x++){const k=y*cols+x;energy[k]=Math.max(energy[k],(1-d/34)*(x%4===0?1:.7));}}
      }
    }
    if(head){
      const cx=Math.round((head.x+head.w-DOT_OFFSET)/DOT_PITCH),cy=Math.round((head.y+head.h/2-DOT_OFFSET)/DOT_PITCH);
      for(let n=0;n<4;n++){const x=cx-Math.floor(Math.random()*6),y=cy+Math.floor(Math.random()*3)-1;if(x>=0&&y>=0&&x<cols&&y<rows)energy[y*cols+x]=Math.max(energy[y*cols+x],.55+Math.random()*.45);}
      head=null;
    }
  }
  // Erasing the whole surface every frame costs as much as painting it. The canvas is only dirty
  // where the previous frame drew, and every earlier frame erased exactly that box, so clearing
  // the last box is enough — the field stays transparent everywhere else.
  let dirty=null;
  const styles=new Map();
  const alphaStyle=(r,g,b,v)=>{
    const bucket=Math.round(Math.min(1,v)*12),key=bucket+'|'+r+'|'+g+'|'+b;
    let style=styles.get(key);
    if(style===undefined){style='rgba('+r+','+g+','+b+','+(bucket/12)+')';styles.set(key,style);}
    return style;
  };
  let lastWipe=-Infinity;
  function drawField(now){
    if(!fctx)return false;
    const [r,g,b]=wsRgb();
    // Incremental erasing depends on the previous box being exact. A missed frame (a resize, a
    // suspended rAF, a zoom that changes the device pixel ratio) can leave a speck behind forever,
    // so a full wipe lands at most 1.75 s after the previous one. Wall time, not frame count: under
    // load the frame rate drops and a frame-counted wipe would stretch exactly when specks are
    // most likely, and a high refresh rate would wipe twice as often as needed. The lit dots are
    // repainted right after, so the picture does not change.
    if(typeof now==='number'&&now-lastWipe>=1750){fctx.clearRect(0,0,fw,fh);dirty=null;lastWipe=now;}
    else if(dirty)fctx.clearRect(dirty[0],dirty[1],dirty[2]-dirty[0],dirty[3]-dirty[1]);
    let lit=false,x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;
    for(let k=0;k<energy.length;k++){
      const v=energy[k];if(v<.02){energy[k]=0;continue;}lit=true;
      const x=at(k%cols),y=at(Math.floor(k/cols)),node=(x-GRID_FIRST)%GRID_CROSS===0&&(y-GRID_FIRST)%GRID_CROSS===0;
      fctx.fillStyle=alphaStyle(r,g,b,Math.min(1,v)*(node?1:.75));
      if(node){
        fctx.fillRect(x-5,y,11,1);fctx.fillRect(x,y-5,1,11);
        if(x-5<x0)x0=x-5;if(x+6>x1)x1=x+6;if(y-5<y0)y0=y-5;if(y+6>y1)y1=y+6;
      }else{
        fctx.fillRect(x,y,DOT_SIZE,DOT_SIZE);
        if(x<x0)x0=x;if(x+DOT_SIZE>x1)x1=x+DOT_SIZE;if(y<y0)y0=y;if(y+DOT_SIZE>y1)y1=y+DOT_SIZE;
      }
      energy[k]=v*.88;
    }
    dirty=lit?[x0,y0,x1,y1]:null;
    return lit;
  }
  /* RATE */
  let meter=null,mctx=null,history=new Array(RATE_COLS).fill(0),lastTick=0,arrived=0,running=runningSessions(statusSource.getSnapshot());
  let paintedColor=null;
  function drawRate(now,force=false){
    if(!mctx)return false;
    let changed=false;
    if(now-lastTick>=RATE_TICK){
      const seconds=lastTick?(now-lastTick)/1000:RATE_TICK/1000;lastTick=now;
      const level=running>0||arrived?dotRateLevel(arrived/seconds):0;arrived=0;
      const height=Math.round(level*RATE_ROWS);
      changed=history.some((h,i)=>h!==(history[i+1]??height));
      history.push(height);history.shift();
    }else if(!force){
      // The meter only changes every RATE_TICK. Between those ticks the loop stays alive while
      // a session runs, but it no longer rebuilds 120 cells and their colours on every frame.
      return running>0||arrived>0||history.some(h=>h>0);
    }
    const litHistory=history.some(h=>h>0),more=running>0||litHistory||arrived>0;
    const color=litHistory?`rgb(${wsRgb().join(',')})`:null;
    if(!force&&!changed&&color===paintedColor)return more;
    paintedColor=color;mctx.clearRect(0,0,RATE_COLS*RATE_PITCH,RATE_ROWS*RATE_PITCH);
    for(let x=0;x<RATE_COLS;x++){
      const h=history[x];
      for(let y=0;y<RATE_ROWS;y++){
        const lit=RATE_ROWS-1-y<h,base=y===RATE_ROWS-1;
        mctx.fillStyle=lit?color:base?'rgba(236,236,232,.35)':'rgba(255,255,255,.07)';
        mctx.fillRect(x*RATE_PITCH,y*RATE_PITCH,2,2);
      }
    }
    return more;
  }
  /* loop */
  // The field is only walked while it has something to show; a long-running session keeps the
  // loop alive for the meter without touching the 5 000-odd field dots every frame.
  let frame=0,disposed=false,fieldLit=false;
  function tick(now){
    frame=0;if(disposed)return;
    if(incoming){arrived+=incoming;if(allowed('field'))head=writingPoint();incoming=0;}
    let more=false;
    if(allowed('field')&&root){if(fieldLit||waves.length||head){feed(now);fieldLit=drawField(now);}more=fieldLit||waves.length>0;}
    else if(root&&fctx&&fieldLit){fctx.clearRect(0,0,fw,fh);waves.length=0;energy.fill(0);fieldLit=false;}
    if(allowed('rate'))more=drawRate(now)||more;
    if(more)frame=requestAnimationFrame(tick);
  }
  function kick(){if(!frame&&!disposed&&getMotion()!=='off')frame=requestAnimationFrame(tick);}
  // Sending: Enter in the composer (not Shift+Enter, not while composing text) or its send key.
  const onKey=event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing&&event.target?.closest?.('[data-composer-card]')&&(event.target.textContent||event.target.value||'').trim())ring();};
  const onClick=event=>{const button=event.target?.closest?.('[data-composer-card] button');if(button&&button.matches(moduleSelector('.GRgSLq_primary,.RlGAzG_primary')))ring();};
  document.addEventListener('keydown',onKey,true);document.addEventListener('click',onClick,true);
  // A session finishing sweeps the scan band; any running session keeps the meter alive.
  const unsubscribe=statusSource.subscribe(()=>{const next=runningSessions(statusSource.getSnapshot());if(next<running)scan();running=next;kick();});
  attach();
  return {
    attachRate(canvas){
      meter=canvas||null;mctx=meter?.getContext?.('2d')??null;
      if(mctx){meter.width=RATE_COLS*RATE_PITCH*2;meter.height=RATE_ROWS*RATE_PITCH*2;mctx.setTransform(2,0,0,2,0,0);drawRate(performance.now(),true);kick();}
    },
    dispose(){
      disposed=true;cancelAnimationFrame(frame);clearInterval(rootTimer);unsubscribe();
      document.removeEventListener('keydown',onKey,true);document.removeEventListener('click',onClick,true);
      textObserver.disconnect();sizeObserver.disconnect();field.remove();if(root)delete root.dataset.acidDots;root=null;
    }
  };
}

    function SkinSymbol({className=''}){return h('svg',{className,viewBox:'0 0 96 96','aria-hidden':true,dangerouslySetInnerHTML:{__html:SYMBOL}});}
function HeroMark(){return h(SkinSymbol,{className:'acid-hero-mark'});}
function SettingsHeader({t}){return h('strong',{className:'acid-settings-title'},t('settings'));}

function NativeDialog({title,children,onClose,className=''}){
  const ref=React.useRef(null),alive=React.useRef(true);
  const close=()=>{const finish=()=>{if(alive.current)onClose();};if(ref.current&&activeAcceptedMotion)activeAcceptedMotion.closeSurface(ref.current,finish,'dialog');else finish();};
  React.useEffect(()=>{alive.current=true;const dialog=ref.current;dialog.showModal();return()=>{alive.current=false;if(dialog.open)dialog.close();};},[]);
  return h('dialog',{ref,className:'acid-dialog '+className,onCancel:event=>{event.preventDefault();close();},onClose:()=>{if(alive.current)onClose();},onClick:event=>{if(event.target===ref.current){const rect=ref.current.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close();}},'aria-label':title},
    h('div',{className:'acid-dialog-heading'},h('h2',null,title),h('button',{type:'button','aria-label':'关闭',onClick:close},'×')),children);
}

function WorkspaceRailButtons({items,numbers,workspaceId,onPick,t,colors,onColor}){
  if(!items.length)return null;
  // Same rule as the classic rows: only a colour the user picked is painted, so the rail keeps its
  // native ink until the palette dialog is used. The right button asks for a colour instead.
  const picked=id=>{try{return normalizeHex(colors?.[id],null);}catch{return null;}};
  return h('nav',{className:'acid-workspace-rail','aria-label':t('workspace')},...items.map((item,i)=>{
    const number=formatWorkspaceIndex(numbers?.[String(item.workspaceId)]??i+1),name=item.title||item.name||item.path?.split(/[\\/]/).filter(Boolean).at(-1)||t('none'),color=picked(String(item.workspaceId));
    return h('button',{key:item.workspaceId,type:'button',className:'acid-rail-workspace','data-acid-workspace':item.workspaceId,
      ...(color?{'data-acid-ws-color':'',style:{'--acid-ws-id':color}}:null),
      title:`${number} ${name}${onColor?` · ${t('ws.color')}`:''}`,'aria-label':`${t('workspace')} ${number} ${name}`,'aria-pressed':workspaceId===item.workspaceId,
      onContextMenu:onColor?event=>{event.preventDefault();onColor(String(item.workspaceId));}:undefined,
      onClick:()=>onPick(item.workspaceId)},number);
  }));
}

function WorkspaceRail(props){
  const [target,setTarget]=React.useState(null);
  React.useLayoutEffect(()=>{
    let observedFrame=null,observedSidebar=null;
    const observer=new MutationObserver(()=>sync());
    const sync=()=>{
      const frame=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node=>!node.closest('[data-acid-motion-owned]'));
      const sidebar=frame?.querySelector(moduleSelector('.mP3x-q_sidebarCol'));
      if(frame!==observedFrame||sidebar!==observedSidebar){
        observer.disconnect();observedFrame=frame;observedSidebar=sidebar;
        if(frame){observer.observe(frame,{attributes:true,attributeFilter:['data-sidebar-collapsed']});observer.observe(sidebar??frame,{childList:true,subtree:true});}
        else observer.observe(document.body,{childList:true,subtree:true});
      }
      // The collapsed native browser keeps this list area empty. Leave its
      // add/search controls, wide list and React-owned children in place.
      const next=frame?.hasAttribute('data-sidebar-collapsed')?sidebar?.querySelector(moduleSelector('[data-slot="sidebar.workspaces"] .GAkraW_listArea')):null;
      setTarget(previous=>previous===next?previous:next??null);
    };
    sync();return()=>observer.disconnect();
  },[]);
  return target?createPortal(h(WorkspaceRailButtons,props),target):null;
}

function sortByNumber(items,numbers){return [...items].sort((a,b)=>(numbers[String(a.workspaceId)]??1e9)-(numbers[String(b.workspaceId)]??1e9));}
// HUD masthead helpers. The token store is optional (tests and the showcase run without one).
const EMPTY_TOKEN_STORE=Object.freeze({subscribe:()=>()=>{},getSnapshot:()=>null});
const HUD_OP_RANK=Object.freeze({attention:0,working:1,done:2});
const HUD_OP_LABEL=Object.freeze({attention:'NEEDS YOU',working:'RUNNING',done:'DONE'});
const HUD_REGISTRATION='<svg class="acid-context-reg" viewBox="0 0 80 92" aria-hidden="true"><path d="M0 4.5h9M4.5 0v9M71 4.5h9M75.5 0v9M0 87.5h9M4.5 83v9M71 87.5h9M75.5 83v9" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
const HUD_ICONS=Object.freeze({
  palette:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2" y="2" width="7" height="7" style="fill:var(--hud-slab)"/><rect x="11.5" y="2.5" width="6" height="6" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="11.5" width="6" height="6" stroke="currentColor" stroke-width="1.4"/><rect x="11.5" y="11.5" width="6" height="6" stroke="currentColor" stroke-width="1.4"/></svg>',
  workspace:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 2v16M8 5v13M13 2v16M18 5v13" stroke="currentColor" stroke-width="2.2"/></svg>'
});
const hudCount=value=>String(value).padStart(2,'0');
function panelLabel(panel){return panel?String(panel).split(/[./:]/).filter(Boolean).at(-1)?.replace(/[-_]+/g,' ').toUpperCase().slice(0,18)||'PANEL':'HOME';}
function workspaceLabel(item,fallback='—'){return item?.title||item?.name||item?.path?.split(/[\\/]/).filter(Boolean).at(-1)||fallback;}
function todayTokenTotal(view){
  if(!Array.isArray(view?.data?.days))return null;
  const today=tokenActivityCalendar().find(day=>day.today),record=view.data.days.find(day=>day.date===today?.date);
  return (record?.input??0)+(record?.output??0);
}
function todayTokens(view){const total=todayTokenTotal(view);return total==null?'—':compactTokens(total);}
// SYS handle: level 0–3 against the three daily thresholds; hazard only past the top one, or when the
// usage feed was lost after it had worked (stale). A host without the feed never alarms.
function sysStatus(view){
  const total=todayTokenTotal(view),thresholds=Array.isArray(view?.thresholds)?view.thresholds:[];
  const level=total==null?0:thresholds.filter(limit=>total>=limit).length;
  if(view?.status==='stale')return {level,alert:true,alertText:'SYNC'};
  if(thresholds.length&&level>=thresholds.length)return {level,alert:true,alertText:`${compactTokens(thresholds.at(-1))}+`};
  return {level,alert:false,alertText:''};
}
function hudOps(ids,activity,shownId,numbers){
  return ids.filter(id=>id!==shownId&&activity[id]).sort((a,b)=>HUD_OP_RANK[activity[a]]-HUD_OP_RANK[activity[b]]||(numbers?.[a]??1e9)-(numbers?.[b]??1e9));
}
// 01 COLOR SYSTEM: workspace colours lead (colour sets + every workspace), then the reading canvas,
// then interaction and the standby colour (the old acid accent, used only when no workspace is open).
function csHead(n,en,label){return h('div',{className:'acid-cs-head'},h('span',null,n),h('b',null,en),h('span',null,label));}
function csSegmented(options,value,onPick,label){
  return h('div',{className:'acid-cs-seg',role:'group','aria-label':label},...options.map(([key,text])=>h('button',{key,type:'button','aria-pressed':value===key,onClick:()=>onPick(key)},text)));
}
function ColorSystem({t,appearance,updateAppearance,items,numbers,identity,marks,activity,setWorkspaceColor,setWorkspaceMark}){
  const [open,setOpen]=React.useState(null);
  const mode=appearance.mode,palette=appearance.palettes[mode],scheme=makeScheme(mode,palette);
  const setPalette=next=>updateAppearance({palettes:{...appearance.palettes,[mode]:{...palette,...next}}});
  const set=normalizeColorSet(appearance.colorSet),setColors=IDENTITY_SETS[set];
  return h('div',{className:'acid-color-system'},
    h('section',{className:'acid-cs-col acid-cs-workspaces','aria-label':t('cs.workspaces')},
      csHead('A','WORKSPACE COLORS',t('cs.workspaces')),
      h('p',{className:'acid-cs-note'},t('cs.sets')),
      h('div',{className:'acid-cs-sets',role:'group','aria-label':t('cs.sets')},...Object.entries(IDENTITY_SETS).map(([key,colors])=>
        h('button',{key,type:'button',className:'acid-cs-set','data-set':key,'aria-pressed':set===key,onClick:()=>updateAppearance({colorSet:key})},
          h('span',{className:'acid-cs-set-name'},h('b',null,key.toUpperCase()),h('span',null,t(`cs.${key}`))),
          h('span',{className:'acid-cs-set-strip','aria-hidden':true},...colors.map((color,i)=>h('i',{key:i,style:{background:color}})))))),
      h('div',{className:'acid-cs-list'},...items.map(item=>{
        const id=String(item.workspaceId),color=identity[id]||setColors[0],custom=!!appearance.workspaceColors?.[id],number=formatWorkspaceIndex(numbers?.[id]??1),expanded=open===id;
        return h('div',{key:id,className:'acid-cs-ws','data-open':expanded?'':undefined,style:{'--acid-ws-id':color,'--acid-ws-id-fore':identityInk(color,custom)}},
          h('button',{type:'button',className:'acid-cs-row','aria-expanded':expanded,onClick:()=>setOpen(expanded?null:id)},
            h(WorkspaceMark,{mark:marks?.[id],state:activity?.[id],className:'acid-cs-mark'}),
            h('b',{className:'acid-cs-num'},number),
            h('span',{className:'acid-cs-name'},h('span',null,workspaceLabel(item)),item.path?h('small',null,item.path):null),
            h('span',{className:'acid-cs-tag','data-custom':custom?'':undefined},custom?'CUSTOM':'AUTO'),
            h('span',{className:'acid-cs-swatch','aria-hidden':true}),
            h('code',null,color)),
          expanded?h('div',{className:'acid-cs-edit'},
            h('div',{className:'acid-cs-picks',role:'group','aria-label':t('ws.color')},...setColors.map((choice,i)=>h('button',{key:i,type:'button','aria-label':choice,'aria-pressed':choice===color,style:{background:choice},onClick:()=>setWorkspaceColor(id,choice)}))),
            h(ColorField,{field:'ws.color',prefix:`acid-cs-${id}`,value:color,t,onColor:choice=>setWorkspaceColor(id,choice)}),
            // The mark is generated from the id, so this is the only way to say "not this one".
            // Candidates are the same generators at fixed seeds; AUTO hands the workspace back to
            // the id-derived mark, and every surface (strip, HUD, mask) follows this choice.
            h('div',{className:'acid-cs-marks',role:'group','aria-label':t('cs.marks')},
              h('button',{type:'button',className:'acid-cs-mark-auto','data-on':!appearance.workspaceMarks?.[id]?'':undefined,
                'aria-pressed':!appearance.workspaceMarks?.[id],onClick:()=>setWorkspaceMark(id,null)},
                h('b',null,'AUTO'),h('small',null,t('cs.markAuto'))),
              ...MARK_CANDIDATES.map(candidate=>{
                const picked=appearance.workspaceMarks?.[id]===candidate.id;
                return h('button',{key:candidate.id,type:'button',className:'acid-cs-mark-pick','data-on':picked?'':undefined,'aria-pressed':picked,
                  'aria-label':`${t('cs.marks')} · ${candidate.family} ${candidate.seed}`,style:{'--acid-ws-id':color},
                  onClick:()=>setWorkspaceMark(id,candidate.id)},h(WorkspaceMark,{mark:candidate,className:'acid-cs-mark'}));
              })),
            h('button',{type:'button',className:'acid-cs-reset',disabled:!custom,onClick:()=>setWorkspaceColor(id,null)},t('cs.resetAuto'))):null);
      }))),
    h('div',{className:'acid-cs-col'},
      h('section',{className:'acid-cs-block','aria-label':t('cs.canvas')},
        csHead('B','READING CANVAS',t('cs.canvas')),
        csSegmented([['paper',t('paper')],['night',t('night')],['adaptive',t('adaptive')]],appearance.canvas,value=>updateAppearance({canvas:value}),t('canvas')),
        h(ColorField,{field:'surface',prefix:'acid-cs',value:palette.surface,t,onColor:color=>setPalette({surface:color})}),
        h(ColorField,{field:'text',prefix:'acid-cs',value:palette.text,t,onColor:color=>setPalette({text:color})}),
        h('p',{className:'acid-cs-contrast',role:'status','aria-live':'polite'},h('b',null,`${scheme.contrast.toFixed(1)} : 1`),h('span',null,t('contrast')+(scheme.adjusted?` · ${t('adjusted')} ${scheme.text}`:'')))),
      h('section',{className:'acid-cs-block','aria-label':t('cs.signal')},
        csHead('C','SIGNAL & STANDBY',t('cs.signal')),
        h(ColorField,{field:'signal',prefix:'acid-cs',value:palette.signal,t,onColor:color=>setPalette({signal:color})}),
        h('p',{className:'acid-cs-note'},t('signal.description')),
        h(ColorField,{field:'accent',prefix:'acid-cs',value:palette.accent,t,onColor:color=>setPalette({accent:color})}),
        h('p',{className:'acid-cs-note'},t('standby.description')),
        h('div',{className:'acid-cs-follow'},h('span',null,t('wsAccent'),h('small',null,t('cs.followNote'))),
          csSegmented([['on',t('wsAccent.on')],['off',t('wsAccent.off')]],appearance.workspaceAccent,value=>updateAppearance({workspaceAccent:value}),t('wsAccent')))),
      h('div',{className:'acid-cs-foot'},h('span',null,t('cs.live')),h('button',{type:'button',onClick:()=>setPalette(DEFAULT_PALETTES[mode])},t('reset')))));
}
// Without the caption adapter, Windows Harness paints its own minimize / maximize / close from a
// probe element it re-reads only when <head> changes. The slab colour moves through a root style
// property, which Harness does not observe, so the masthead also writes the colour into <head>:
// each workspace change is then a real edit and the native buttons follow the slab. With no
// workspace colour the rule is dropped and planar.css's palette fallback applies.
const CAPTION_PROBE='html[data-industrial-acid][data-windows-titlebar] body>span[style*="--dsw-specific-sidebar-fill"]';
function syncCaptionProbe(accent){
  let style=document.head.querySelector('style[data-acid-caption-probe]');
  if(!/^#[\da-f]{3,8}$/i.test(accent??'')){style?.remove();return;}
  if(!style){style=document.createElement('style');style.dataset.acidCaptionProbe='';document.head.append(style);}
  style.textContent=`${CAPTION_PROBE}{--dsw-specific-sidebar-fill:${accent};--dsw-alias-label-primary:${foreground(accent)}}`;
}
function Masthead(props){
  const items=props.useWorkspaces(state=>state.items);
  const current=props.useSessions(state=>Object.values(state.byId).find(session=>(session.retainedBy?.mainView??0)>0)?.id);
  const panel=props.usePanelInfo(state=>state.activePanelId),numbers=workspaceNumbers(items),ordered=sortByNumber(items,numbers),workspace=workspaceContext(items,current,numbers);
  const appearance=props.useAppearance();
  // Identity is resolved once for the whole list: the masthead paints the active workspace with it,
  // the rail and the classic rows paint the ones the palette dialog stored a colour for.
  const identity=workspaceIdentity(items.map(item=>String(item.workspaceId)),numbers,appearance.workspaceColors);
  const identityColor=workspace?identity[String(workspace.workspaceId)]:null;
  const classic=appearance.sidebarStyle==='classic';
  const context=React.useRef(null),previous=React.useRef(null);
  const [picker,setPicker]=React.useState(false),[colorTarget,setColorTarget]=React.useState(null),[nativeState,setNativeState]=React.useState(null);
  const [paletteOpen,setPaletteOpen]=React.useState(false);
  const [,setOrderRevision]=React.useState(0);
  // The current workspace decides the skin's colour. Hovering another strip or line only lights
  // that strip or line in its own colour; the skin and the masthead stay on the current workspace.
  const accent=identityColor??null;
  const statusSource=props.statusSource??idleStatusSource;
  const statuses=React.useSyncExternalStore(statusSource.subscribe,statusSource.getSnapshot,statusSource.getSnapshot);
  const activity=workspaceActivity(items,statuses);
  const ids=items.map(item=>String(item.workspaceId));
  const marks=React.useMemo(()=>workspaceMarks(ids,numbers,appearance.workspaceMarks),[ids.join('|'),JSON.stringify(numbers),appearance.workspaceMarks]);
  const tokenStore=props.tokenStore??EMPTY_TOKEN_STORE;
  const tokenView=React.useSyncExternalStore(tokenStore.subscribe,tokenStore.getSnapshot,tokenStore.getSnapshot);
  const shownId=workspace?String(workspace.workspaceId):null;
  const shownItem=shownId?items.find(item=>String(item.workspaceId)===shownId):null;
  let running=0,waiting=0;
  for(const status of statuses.values?.()??[]){if(status?.running===true)running++;if(status?.pendingInteraction!==undefined)waiting++;}
  const ops=hudOps(ordered.map(item=>String(item.workspaceId)),activity,shownId,numbers);
  React.useLayoutEffect(()=>{const root=document.documentElement;root.setAttribute('data-acid-masthead','hud');return()=>root.removeAttribute('data-acid-masthead');},[]);
  React.useLayoutEffect(()=>{props.setWorkspaceAccent?.(accent);},[accent]);
  React.useEffect(()=>()=>props.setWorkspaceAccent?.(null),[]);
  const copy=React.useRef(props.t);copy.current=props.t;
  const native=window.dshDesktop?.windowControls;
  // Windows reports its caption buttons through the desktop bridge; the macOS build exposes no
  // such channel, because there the traffic lights are drawn by the system in the top-left
  // corner. Drawing the caption column anyway keeps the skin's own top-right controls visible on
  // macOS, where the native ones are underneath the masthead and unreachable.
  const macCaption=/Mac/i.test(navigator.userAgentData?.platform||navigator.platform||'');
  const winChrome=!!native||macCaption;
  React.useEffect(()=>{if(!native)return;let alive=true;const refresh=()=>native.invoke('state').then(state=>{if(alive)setNativeState(state);}).catch(()=>{});refresh();window.addEventListener('resize',refresh);return()=>{alive=false;window.removeEventListener('resize',refresh);};},[native]);
  // Closing goes through the one window operation the desktop bridge does expose, which is gated
  // on the shortcut revision. Reading that revision must not disturb the shortcut store:
  // `shortcuts.get(definitions)` REPLACES the saved definitions, so passing an empty list here
  // would silently wipe the user's shortcuts. The subscription reports the current snapshot
  // without writing anything, so the revision is taken from there.
  // On macOS the caption column is real: every action goes through the host half, which can reach
  // the window's accessibility interface. `nativeState` mirrors whatever the host reports so the
  // glyphs stay truthful after the window is moved by other means.
  const macControls=macCaption&&!native;
  // `ctx` is not in scope here: this component is registered from `apply`, so the RPC seam arrives
  // as a prop. Reaching for a module-level `ctx` would throw on first render.
  const hostRpc=props.hostRpc;
  const hostWindow=action=>hostRpc?.('industrial-acid/window-control',{action});
  // Closing has a renderer-side route that minimise and zoom do not: the desktop bridge exposes
  // `keyboard.closeWindow`, gated on the current shortcut revision. It is preferred because it
  // needs no host-side module, so it keeps working on a host started before this code existed.
  // The revision arrives by subscription; reading it with `shortcuts.get([])` would overwrite the
  // user's saved shortcuts, because that call persists whatever it is given.
  const [closeRevision,setCloseRevision]=React.useState(undefined);
  React.useEffect(()=>{
    const shortcuts=window.dshDesktop?.shortcuts;
    if(!shortcuts?.subscribe)return;
    return shortcuts.subscribe(snapshot=>setCloseRevision(snapshot?.revision));
  },[]);
  const bridgeClose=()=>{
    const close=window.dshDesktop?.keyboard?.closeWindow;
    if(!close||closeRevision===undefined)return false;
    close(closeRevision).catch(()=>{});
    return true;
  };
  React.useEffect(()=>{
    if(!macControls||!hostRpc)return;
    let alive=true;
    const sync=async()=>{
      try{const result=await hostWindow('state');if(alive&&result?.ok)setNativeState(result.value);}catch{}
    };
    sync();
    window.addEventListener('resize',sync);
    const timer=setInterval(sync,4000);
    return()=>{alive=false;window.removeEventListener('resize',sync);clearInterval(timer);};
  },[macControls]);
  React.useLayoutEffect(()=>{
    const root=document.documentElement;
    const last=previous.current;
    if(workspace)updateWorkspaceHeader(context.current,workspace.index,workspace.title,props.getMotion());
    else{cancelWorkspaceHeader();context.current.querySelector('#workspace-index').textContent='—';delete context.current.querySelector('#workspace-index').dataset.ordinal;context.current.querySelector('#workspace-name').textContent=props.t('none');context.current.setAttribute('aria-label',props.t('workspace'));}
    if(last&&workspace&&last.workspaceId!==workspace.workspaceId){
      const number=formatWorkspaceIndex(workspace.index);
      props.motion()?.revealStage('workspace',workspace.index>(last.index??0)?1:-1,{number,label:`WS ${number} · ${workspace.title}`,mark:context.current?.querySelector('.acid-context-mark .acid-ws-mark-host')?.innerHTML});
    }
    else if(last&&last.panel!==panel)props.motion()?.revealStage('page','down-up',{label:`→ ${panelLabel(panel)}`});
    previous.current={...workspace,panel};syncWorkspaceOrdinals(items,workspaceNumbers(items),appearance.workspaceColors);
  },[workspace?.index,workspace?.workspaceId,workspace?.title,panel,items,appearance,identityColor]);
  // One colour for the slab and the whole skin: the current workspace's.
  React.useLayoutEffect(()=>{
    const root=document.documentElement;
    if(accent){root.style.setProperty('--acid-ws-context',accent);root.style.setProperty('--acid-ws-context-fore',foreground(accent));}
    else{root.style.removeProperty('--acid-ws-context');root.style.removeProperty('--acid-ws-context-fore');}
    if(!native&&root.hasAttribute('data-windows-titlebar'))syncCaptionProbe(accent);
  },[accent]);
  React.useEffect(()=>()=>syncCaptionProbe(null),[]);
  // The classic list is the only layout whose reorder never announces itself: a drag leaves the
  // persisted order alone, so the numbers drift away from what is on screen. The rendered list is
  // read instead, and a settled permutation that differs from the stored one is adopted; the bump
  // re-renders the rail and the picker with the new numbers. Chips and ordinals paint on the next
  // frame, before the browser paints it; adopting a dragged order stays on the short settle.
  // The classic list is also where the colour belongs: the collapsed rail is invisible whenever the
  // sidebar is open, so every workspace row carries its own chip, and right-clicking the row opens
  // the same dialog. Both write through setColorTarget, the state the picker swatch already uses.
  React.useEffect(()=>{
    let timer=0;
    const chips=()=>{
      const colors=appearance.workspaceColors||{};
      for(const chip of document.querySelectorAll('[data-acid-ws-chip]')){
        const color=normalizeHex(colors[chip.getAttribute('data-acid-ws-chip')],null);
        if(color){chip.style.setProperty('--acid-ws-id',color);chip.setAttribute('data-acid-ws-picked','');}
        else{chip.style.removeProperty('--acid-ws-id');chip.removeAttribute('data-acid-ws-picked');}
      }
    };
    const paint=()=>{syncWorkspaceOrdinals(items,workspaceNumbers(items),appearance.workspaceColors);chips();};
    const settle=()=>{timer=0;if(classic&&adoptNativeWorkspaceOrder(items))setOrderRevision(value=>value+1);paint();};
    const decorate=()=>{
      if(!classic)return;
      for(const row of document.querySelectorAll('[data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]')){
        if(row.querySelector('[data-acid-ws-chip]'))continue;
        const id=row.dataset.rowKey.slice(10),chip=document.createElement('button');
        chip.type='button';chip.className='acid-ws-chip';chip.title=copy.current('ws.color');
        chip.setAttribute('data-acid-ws-chip',id);chip.setAttribute('aria-label',copy.current('ws.color'));
        chip.setAttribute('aria-haspopup','dialog');
        chip.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setColorTarget(id);});
        // Ride inside the row's own action cluster: that cluster already hides itself until the row is
        // hovered and spaces its buttons, so the chip inherits both instead of inventing a rhythm of
        // its own next to two buttons it knows nothing about.
        const actions=row.querySelector('[class*="rowActions"]');
        if(actions)actions.insertBefore(chip,actions.firstElementChild);
        else row.append(chip);
      }
    };
    // One paint per frame. The native rows only need to match the list at the next paint, and the
    // debounced settle below is what adopts a reorder.
    let frame=0;
    const changed=()=>{clearTimeout(timer);timer=setTimeout(settle,240);if(frame)return;frame=requestAnimationFrame(()=>{frame=0;paint();decorate();});};
    const list=document.querySelector('[data-slot="sidebar.workspaces"]');
    const observer=new MutationObserver(changed);
    observer.observe(list||document.body,{childList:true,subtree:true});
    const context=event=>{
      if(!classic||!(event.target instanceof Element))return;
      const row=event.target.closest('[data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]');
      if(!row)return;
      event.preventDefault();event.stopPropagation();
      setColorTarget(row.dataset.rowKey.slice(10));
    };
    document.addEventListener('contextmenu',context,true);
    changed();
    return()=>{observer.disconnect();clearTimeout(timer);if(frame)cancelAnimationFrame(frame);document.removeEventListener('contextmenu',context,true);for(const chip of document.querySelectorAll('[data-acid-ws-chip]'))chip.remove();};
  },[items,appearance.workspaceColors,classic]);
  React.useEffect(()=>()=>cancelWorkspaceHeader(),[]);
  // Closing is answered by the bridge, which reports nothing back; the other two return the
  // settled state and update the glyph. A closed window legitimately becomes unreadable, so an
  // unavailable state after a successful action is not a failure.
  const windowAction=async action=>{
    if(native)return native.invoke(action).then(state=>setNativeState(state)).catch(()=>{});
    if(action==='close'&&bridgeClose())return;
    if(!hostRpc)return;
    try{
      const result=await hostWindow(action);
      if(result?.ok)setNativeState(result.value);
    }catch{}
  };
  return h(React.Fragment,null,h('div',{className:'acid-mac-native-slot','aria-hidden':true}),h('header',{className:'acid-masthead','data-acid-hud':'','data-native-controls':native?'true':'false','data-acid-masthead-actions':'','data-acid-caption':winChrome?'':undefined,'aria-label':'DeepSeek Harness'},
    h('div',{className:'acid-wordmark'},h('button',{type:'button',className:'acid-brand-home','aria-label':'DeepSeek Harness',onClick:props.goHome,onContextMenu:native?.menu?event=>{event.preventDefault();native.menu('application',event.clientX,event.clientY).catch(()=>{});}:undefined},h(SkinSymbol,{className:'acid-brand-symbol'}),h('span',{className:'acid-wordmark-svg',dangerouslySetInnerHTML:{__html:MASTHEAD}}))),
    h('div',{className:'acid-menus'},
      h('button',{type:'button','aria-haspopup':'dialog',onClick:()=>setPaletteOpen(true)},h('span',{className:'acid-hud-serial','aria-hidden':true},'01'),h('span',{className:'acid-hud-icon',dangerouslySetInnerHTML:{__html:HUD_ICONS.palette}}),h('span',{className:'acid-hud-key'},props.t('cs.key'))),
      h('button',{type:'button',title:props.t('sidebarStyle'),'aria-pressed':classic,onClick:()=>props.setSidebarStyle(classic?'next':'classic')},h('span',{className:'acid-hud-serial','aria-hidden':true},'02'),h('span',{className:'acid-hud-icon',dangerouslySetInnerHTML:{__html:HUD_ICONS.workspace}}),h('span',{className:'acid-hud-key'},props.t('workspace')))),
    h('button',{ref:context,type:'button',className:'acid-context workspace-display','data-acid-identity':accent||undefined,style:accent?{'--acid-ws-context':accent,'--acid-ws-context-fore':foreground(accent)}:undefined,onClick:()=>setPicker(true),disabled:items.length===0,'aria-label':props.t('workspace')},
      h('span',{className:'workspace-counter'},h('strong',{className:'acid-context-number workspace-index',id:'workspace-index'},'—')),
      h('span',{className:'workspace-detail'},h('span',{className:'acid-meta'},'ACTIVE WORKSPACE'),h('span',{className:'workspace-name-slot'},h('span',{className:'acid-context-title',id:'workspace-name',title:workspace?.title},props.t('none'))),shownItem?.path?h('span',{className:'acid-context-path',title:shownItem.path},shownItem.path):null),
      shownId&&marks[shownId]?h('span',{className:'acid-context-mark','aria-hidden':true},h(WorkspaceMark,{mark:marks[shownId],state:activity[shownId]}),h('span',{dangerouslySetInnerHTML:{__html:HUD_REGISTRATION}})):null,
      h('span',{className:'acid-workspace-arrow','aria-hidden':true},'↗')),
    h('div',{className:'acid-hud'},
      h('div',{className:'acid-hud-fields'},
        ...[['SESSIONS',hudCount(shownItem?.sessionIds?.length??0)],['RUNNING',hudCount(running)],['WAITING',hudCount(waiting)],['TOKENS · TODAY',todayTokens(tokenView)]].map(([label,value])=>h('span',{key:label,className:'acid-hud-field'},h('span',null,label),label==='TOKENS · TODAY'
          // Today's total with the live arrival rate beside it (dot-motion.js draws the meter).
          ?h('b',{className:'acid-hud-tokens'},h('span',null,value),h('canvas',{className:'acid-hud-rate','aria-hidden':true,ref:canvas=>props.dots?.()?.attachRate(canvas)}))
          :h('b',null,value)))),
      h('div',{className:'acid-hud-ops'},h('span',{className:'acid-hud-label'},'OPS'),
        ops.length?ops.slice(0,4).map(id=>{
          const state=activity[id],number=formatWorkspaceIndex(numbers[id]??1),name=workspaceLabel(items.find(item=>String(item.workspaceId)===id));
          return h('button',{key:id,type:'button',className:'acid-hud-op','data-state':state,style:{'--acid-ws-id':identity[id]},title:`${number} ${name} · ${props.t(`ws.${state}`)}`,'aria-label':`${number} ${name} · ${props.t(`ws.${state}`)}`,onClick:()=>{
            if(id===workspace?.workspaceId){props.goHome();return;}
            props.motion()?.captureStage();props.pickWorkspace(id);
          }},h(WorkspaceMark,{mark:marks[id],state,className:'acid-hud-op-mark'}),h('span',{className:'acid-hud-op-text'},h('b',null,number),h('span',null,HUD_OP_LABEL[state])));
        }):h('span',{className:'acid-hud-quiet'},'ALL QUIET'),
        ops.length>4?h('span',{className:'acid-hud-more'},`+${ops.length-4}`):null)),
    winChrome?h('div',{className:'acid-window-controls','data-acid-chrome':'vertical','data-acid-mac':macCaption&&!native?'true':undefined},
      // On macOS the desktop bridge offers no minimize or zoom channel at all, so those two
      // buttons are present but disabled rather than silently dead. Closing is wired, because
      // the bridge does expose exactly that one operation.
      h('button',{type:'button','aria-label':'最小化',title:'最小化',onClick:()=>windowAction('minimize')},'−'),
      h('button',{type:'button','aria-label':nativeState?.maximized?'还原':'最大化',title:nativeState?.maximized?'还原':'最大化',onClick:()=>windowAction('maximize')},nativeState?.maximized?'▣':'□'),
      h('button',{type:'button','aria-label':'关闭',title:'关闭',onClick:()=>windowAction('close')},'×')):null),
    appearance.sidebarStyle==='classic'?h(WorkspaceRail,{items:ordered,numbers,workspaceId:workspace?.workspaceId,t:props.t,colors:appearance.workspaceColors,onColor:setColorTarget,onPick:id=>{
      if(id===workspace?.workspaceId){props.goHome();return;}
      props.motion()?.captureStage();props.pickWorkspace(id);
    }}):null,
    appearance.sidebarStyle!=='classic'?h(SidebarNext,{items,numbers,workspaceId:workspace?.workspaceId,colors:appearance.workspaceColors,markChoices:appearance.workspaceMarks,colorSet:appearance.colorSet,onColor:props.setWorkspaceColor,t:props.t,motion:props.motion,toggleSidebar:props.toggleSidebar,statusSource:props.statusSource,onPick:id=>{
      if(id===workspace?.workspaceId){props.goHome();return;}
      props.motion()?.captureStage();props.pickWorkspace(id);
    }}):null,
    paletteOpen?h(NativeDialog,{title:props.t('cs.title'),className:'acid-cs-dialog',onClose:()=>setPaletteOpen(false)},props.updateAppearance?h(ColorSystem,{t:props.t,appearance,updateAppearance:props.updateAppearance,items:ordered,numbers,identity,marks,activity,setWorkspaceColor:props.setWorkspaceColor,setWorkspaceMark:props.setWorkspaceMark}):h(props.paletteSettings,{t:props.t,prefix:'acid-masthead-palette'})):null,
    picker?h(NativeDialog,{title:props.t('workspace'),className:'acid-workspace-dialog',onClose:()=>setPicker(false)},...ordered.map((item,i)=>{
      // Every row keeps its native pick target and gains the one thing the classic layout never
      // had: a swatch that opens the colour field for that workspace. The swatch is a sibling, not
      // a child, because a button inside a button is invalid and swallows the outer click.
      const id=String(item.workspaceId),number=formatWorkspaceIndex(numbers[id]??i+1),name=item.title||item.name||item.path?.split(/[\\/]/).filter(Boolean).at(-1)||props.t('none');
      return h('div',{key:item.workspaceId,className:'acid-workspace-entry',style:{'--acid-ws-id':identity[id]}},
        h('button',{type:'button',className:'acid-workspace-option','data-acid-workspace':item.workspaceId,'aria-pressed':workspace?.workspaceId===id,onClick:()=>{setPicker(false);props.pickWorkspace(item.workspaceId);}},h('span',null,number),h('strong',null,name),h('span',{'aria-hidden':true},workspace?.workspaceId===id?'↗':'+')),
        h('button',{type:'button',className:'acid-workspace-swatch','data-workspace-color':id,'data-acid-ws-picked':appearance.workspaceColors?.[id]?'':'',style:{'--acid-ws-id':identity[id]},title:`${copy.current('ws.color')} · ${number} ${name}`,'aria-label':`${copy.current('ws.color')} · ${number} ${name}`,'aria-haspopup':'dialog','aria-expanded':colorTarget===id,onClick:()=>setColorTarget(current=>current===id?null:id)}));
    })):null,
    colorTarget!=null?h(NativeDialog,{title:`${copy.current('ws.color')} · ${items.filter(entry=>String(entry.workspaceId)===colorTarget).map(entry=>entry.title||entry.name||entry.path?.split(/[\\/]/).filter(Boolean).at(-1))[0]||''}`,className:'acid-workspace-dialog',onClose:()=>setColorTarget(null)},
      h('div',{className:'acid-workspace-color',style:{'--acid-ws-id':identity[colorTarget]}},
        h(ColorField,{field:'ws.color',prefix:`acid-ws-${colorTarget}`,value:identity[colorTarget]||IDENTITY_COLORS[0],t:props.t,onColor:color=>props.setWorkspaceColor(colorTarget,color)}),
        h('button',{type:'button',className:'acid-workspace-color-reset',disabled:!appearance.workspaceColors?.[colorTarget],onClick:()=>props.setWorkspaceColor(colorTarget,null)},props.t('ws.color.reset')))):null);
}

    // NEXT sidebar: staggered workspace strips, hover flyout, identity colours.
// Native rows stay mounted and own every action; this layer only arranges
// them and proxies interaction, so ordering, menus and drag reorder stay native.
const IDENTITY_PREF=`${ID}:workspace-identity`;
const WORKSPACE_COLORS_PREF=`${ID}:workspace-colors`;
function normalizeWorkspaceColors(value){
  return Object.fromEntries(Object.entries(value&&typeof value==='object'&&!Array.isArray(value)?value:{}).flatMap(([id,color])=>{
    const hex=normalizeHex(color,null);return hex?[[id,hex]]:[];
  }));
}
// Approved v3 order: slot k keeps its persisted index, so existing workspaces
// are re-mapped onto this palette by the slot they were already given.
const IDENTITY_COLORS=Object.freeze(['#C6F500','#FF2D78','#FF6A1A','#2B45FF','#9B4DFF','#00D1E0','#FFE600','#00F5A0','#FF9F1C','#FF4FD8']);
// Colour sets decide which ten colours new (and un-customised) workspaces are dealt. Slots stay
// the same, so switching sets recolours every AUTO workspace in place; custom colours win.
const IDENTITY_SETS=Object.freeze({
  neon:IDENTITY_COLORS,
  industrial:Object.freeze(['#D9C21E','#C8432B','#E07A1F','#3D63B8','#8A63B5','#2F9E96','#C9BE9F','#6E9C3A','#E3955A','#B0476A']),
  polar:Object.freeze(['#72E8ED','#8058EB','#4FA3FF','#A8F0D8','#6170FF','#9AD1FF','#3FD0B0','#C4B2FF','#7FB2C9','#E2F4FF'])
});
let identityPalette=IDENTITY_COLORS;
function normalizeColorSet(value){return typeof value==='string'&&Object.hasOwn(IDENTITY_SETS,value)?value:'neon';}
function setIdentitySet(value){identityPalette=IDENTITY_SETS[normalizeColorSet(value)];}
function assignIdentity(state,ids){
  const next={next:Number.isSafeInteger(state?.next)&&state.next>=0?state.next:0,map:{...(state&&typeof state.map==='object'?state.map:{})}};
  if(state?.v)next.v=state.v;
  let changed=false;
  for(const id of ids){
    const current=next.map[id];
    if(Number.isInteger(current)&&current>=0&&current<IDENTITY_COLORS.length)continue;
    next.map[id]=next.next%IDENTITY_COLORS.length;next.next+=1;changed=true;
  }
  return {state:next,changed};
}
function loadIdentity(){try{return JSON.parse(localStorage.getItem(IDENTITY_PREF))||{};}catch{return {};}}
// v3 palette: one-time re-map of existing workspaces onto the approved order
// by their workspace number (001 lime, 002 pink, ...). After that the colour
// is persisted per workspace again and new workspaces take the next slot.
const IDENTITY_VERSION=3;
function migrateIdentity(state,ids,numbers){
  if(state?.v===IDENTITY_VERSION||!ids.length||!numbers||!ids.every(id=>numbers[id]))return {state,migrated:false};
  const ordered=[...ids].sort((a,b)=>numbers[a]-numbers[b]);
  const fresh=assignIdentity({next:0,map:{}},ordered).state;fresh.v=IDENTITY_VERSION;
  return {state:fresh,migrated:true};
}
function workspaceIdentity(ids,numbers,colors={}){
  const migration=migrateIdentity(loadIdentity(),ids,numbers);
  const result=assignIdentity(migration.state,ids),state=result.state,changed=result.changed||migration.migrated;
  if(changed)try{localStorage.setItem(IDENTITY_PREF,JSON.stringify(state));}catch{}
  return Object.fromEntries(ids.map(id=>[id,normalizeHex(colors[id],identityPalette[state.map[id]])]));
}
// Workspace marks: a flat symbol under each strip's number. Four families (pixel totem,
// registration, data tag, hazard) are dealt out like the identity colours, so neighbours differ;
// the exact shape comes from the workspace id, so it never changes when strips are reordered.
// The session state plays on the mark itself (see sidebar-next.css, section 10).
const MARK_FAMILIES=Object.freeze(['totem','registration','data','hazard']);
function markSeed(id){let hash=2166136261;for(const ch of String(id))hash=Math.imul(hash^ch.charCodeAt(0),16777619);return hash>>>0;}
function markRandom(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function markFamily(slot){const n=Number.isInteger(slot)&&slot>=0?slot:0;return MARK_FAMILIES[(n+Math.floor(n/4))%MARK_FAMILIES.length];}
// The mark is generated from the workspace id, so "this icon does not feel right" can never be
// fixed by anything the user does. These candidates are the same generators at fixed seeds:
// the library is code, not artwork, and a pick simply overrides the hash.
const MARK_CANDIDATE_SEEDS=Object.freeze([7,19,31,47,71,97,131,173]);
const MARK_CANDIDATES=Object.freeze(MARK_FAMILIES.flatMap(family=>MARK_CANDIDATE_SEEDS.map(seed=>
  Object.freeze({id:`${family}:${seed}`,family,seed}))));
const MARK_CANDIDATE_BY_ID=new Map(MARK_CANDIDATES.map(candidate=>[candidate.id,candidate]));
const WORKSPACE_MARKS_PREF=`${ID}:workspace-marks`;
function normalizeWorkspaceMarks(value){
  const out={};
  if(!value||typeof value!=='object')return out;
  for(const[id,choice]of Object.entries(value))if(MARK_CANDIDATE_BY_ID.has(choice))out[id]=choice;
  return out;
}
function markChoiceFor(id,choices){
  const candidate=choices?.[id]&&MARK_CANDIDATE_BY_ID.get(choices[id]);
  return candidate?{family:candidate.family,seed:candidate.seed}:null;
}
function workspaceMarks(ids,numbers,choices){
  let map={};try{map=JSON.parse(localStorage.getItem(IDENTITY_PREF))?.map||{};}catch{}
  const ordered=[...ids].sort((a,b)=>(numbers?.[a]??1e9)-(numbers?.[b]??1e9));
  return Object.fromEntries(ids.map(id=>{
    const picked=markChoiceFor(id,choices);
    if(picked)return[id,picked];
    return[id,{family:markFamily(Number.isInteger(map[id])?map[id]:ordered.indexOf(id)),seed:markSeed(id)}];
  }));
}
const MARK_INK='currentColor';
const MARK_SHAPES={
  totem(r){
    let out='';
    for(let y=0;y<7;y++)for(let x=0;x<3;x++){
      if(!(x===2?r()>.35:r()>.5))continue;
      for(const column of x===2?[2]:[x,4-x])out+=`<rect class="mk-px" x="${4.5+column*5}" y="${2.5+y*5}" width="5" height="5" fill="${MARK_INK}" style="animation-delay:${(y*.11).toFixed(2)}s"/>`;
    }
    return out;
  },
  registration(r){
    const glyph=Math.floor(r()*8),filled=r()>.5,fill=filled?MARK_INK:'none',stroke=`stroke="${MARK_INK}" stroke-width="1.6"`;
    const corners=[[3,5,1,1],[31,5,-1,1],[3,35,1,-1],[31,35,-1,-1]].map(([x,y,dx,dy])=>`<path d="M${x} ${y+5*dy}V${y}H${x+5*dx}" ${stroke}/>`).join('');
    const shape=[
      `<circle cx="17" cy="20" r="7" fill="${fill}" ${stroke}/>`,
      `<rect x="10.5" y="13.5" width="13" height="13" fill="${fill}" ${stroke}/>`,
      `<path d="M17 12.5L24.5 26H9.5Z" fill="${fill}" ${stroke}/>`,
      `<path d="M17 11.5L25.5 20L17 28.5L8.5 20Z" fill="${fill}" ${stroke}/>`,
      `<circle cx="17" cy="20" r="7.5" fill="none" ${stroke}/><circle cx="17" cy="20" r="2.8" fill="${MARK_INK}"/>`,
      `<circle cx="17" cy="20" r="7" fill="none" ${stroke}/><path d="M17 13A7 7 0 0 1 17 27Z" fill="${MARK_INK}"/>`,
      `<path d="M17 11v18M8 20h18" stroke="${MARK_INK}" stroke-width="${filled?4:1.6}"/>`,
      `<rect x="9.5" y="12.5" width="15" height="15" fill="none" ${stroke}/><rect x="13.5" y="16.5" width="7" height="7" fill="${fill}" ${stroke}/>`
    ][glyph];
    const tick=`<path d="M${r()>.5?29:5} 20h${r()>.5?3:-3}" ${stroke}/>`;
    return `<g class="mk-corners">${corners}</g><g class="mk-glyph">${shape}</g>${tick}`;
  },
  data(r){
    let x=0;const pattern=[];
    while(x<28){const width=1+Math.floor(r()*3);if(r()>.3)pattern.push([x,width]);x+=width+1;}
    const bars=[0,28].map(offset=>pattern.map(([bx,width])=>`<rect x="${offset+bx}" y="0" width="${width}" height="12" fill="${MARK_INK}"/>`).join('')).join('');
    let dots='';
    for(let y=0;y<3;y++)for(let k=0;k<5;k++)if(r()>.45)dots+=`<rect class="mk-dot" x="${4+k*6}" y="${19+y*5}" width="3" height="3" fill="${MARK_INK}" style="animation-delay:${(r()*1.2).toFixed(2)}s"/>`;
    const code=Math.floor(r()*0xFFFF).toString(16).toUpperCase().padStart(4,'0');
    return `<svg x="3" y="3" width="28" height="12" overflow="hidden"><g class="mk-bars">${bars}</g></svg>${dots}<text x="17" y="39.5" text-anchor="middle" fill="${MARK_INK}" font-size="7" font-weight="700" letter-spacing=".3">${code.slice(0,2)}·${code.slice(2)}</text>`;
  },
  hazard(r){
    const direction=r()>.5?1:-1;let stripes='';
    for(let k=-3;k<9;k++){const x=k*6;stripes+=`<path d="M${direction>0?x:x+8} 0L${direction>0?x+8:x} 10" stroke="${MARK_INK}" stroke-width="2.6"/>`;}
    const icons=[
      `<path d="M8 20l6 6-6 6M15 20l6 6-6 6M22 20l6 6-6 6" fill="none" stroke="${MARK_INK}" stroke-width="2"/>`,
      `<path d="M10 33L24 19M14 19h10v10" fill="none" stroke="${MARK_INK}" stroke-width="2.2"/>`,
      `<path d="M17 18L27 35H7Z" fill="none" stroke="${MARK_INK}" stroke-width="1.8"/><path d="M17 24v5M17 31v1.6" stroke="${MARK_INK}" stroke-width="2"/>`,
      `<path d="M19 17L11 28h6l-2 8 8-11h-6Z" fill="${MARK_INK}"/>`,
      `<path d="M8 23h16l-4-4M26 31H10l4 4" fill="none" stroke="${MARK_INK}" stroke-width="2"/>`,
      `<circle cx="17" cy="27" r="7" fill="none" stroke="${MARK_INK}" stroke-width="1.8"/><path d="M17 17v6M17 31v6M7 27h6M21 27h6" stroke="${MARK_INK}" stroke-width="1.8"/>`
    ];
    return `<svg x="3" y="3" width="28" height="10" overflow="hidden"><g class="mk-stripes" data-dir="${direction}">${stripes}</g></svg><rect x="3" y="3" width="28" height="10" fill="none" stroke="${MARK_INK}" stroke-width="1.2"/><g class="mk-icon">${icons[Math.floor(r()*icons.length)]}</g>`;
  }
};
const MARK_STATES=new Set(['working','attention','done','aborted']);
// One markup string, so the React rail and the static showcase draw exactly the same mark.
function markHtml(family,seed,state){
  const kind=MARK_SHAPES[family]?family:MARK_FAMILIES[0],status=MARK_STATES.has(state)?state:'idle';
  const body=`<svg class="acid-ws-mark-svg" width="34" height="40" viewBox="0 0 34 40" fill="none" aria-hidden="true">${MARK_SHAPES[kind](markRandom(seed>>>0))}</svg>`;
  const extra=status==='working'?'<span class="acid-ws-mark-scan"></span>'
    :status==='done'?'<span class="acid-ws-mark-badge"><svg width="9" height="9" viewBox="0 0 9 9" aria-hidden="true"><path d="M1.5 4.6L3.6 6.6L7.5 2.2" fill="none" stroke="var(--mk-bg)" stroke-width="1.6"/></svg></span>'
    :status==='aborted'?'<svg class="acid-ws-mark-slash" width="34" height="40" viewBox="0 0 34 40" aria-hidden="true"><path d="M31 3L3 37" stroke="currentColor" stroke-width="2.2"/></svg>':'';
  return `<span class="acid-ws-mark" data-family="${kind}" data-state="${status}"><span class="acid-ws-mark-body">${body}</span>${extra}</span>`;
}
function WorkspaceMark({mark,state,className='acid-ws-mark-host'}){
  if(!mark)return null;
  return h('span',{className,'aria-hidden':true,dangerouslySetInnerHTML:{__html:markHtml(mark.family,mark.seed,state)}});
}

// Keep the approved sheet's ink; custom colours select a readable foreground.
const STRIP_INK='#0B0C0D';
function identityInk(color,custom=false){return custom?foreground(color):STRIP_INK;}
// Stable, append-style numbering. The skin keeps its own ordered list of
// workspace ids: the first run adopts the native order (so nothing visibly
// renumbers), new workspaces are appended (number = count + 1), deleted ones
// drop out and the rest close the gap in order. A reorder the user performs
// (native drag, or dragging strips) rewrites the order, so numbers always
// follow what is on screen.
const ORDER_PREF=`${ID}:workspace-order`;
function rankWorkspaces(stored,ids,adopt=false){
  const present=new Set(ids);
  let order=[...new Set((Array.isArray(stored)?stored:[]).filter(id=>typeof id==='string'))];
  if(ids.length){
    if(adopt)order=[...ids];
    else{order=order.filter(id=>present.has(id));for(const id of ids)if(!order.includes(id))order.push(id);}
  }
  const numbers={};let n=0;
  for(const id of order)if(present.has(id))numbers[id]=++n;
  return {order,numbers};
}
function moveInOrder(order,id,beforeId){
  const next=order.filter(entry=>entry!==id);
  const at=beforeId==null?-1:next.indexOf(beforeId);
  if(at<0)next.push(id);else next.splice(at,0,id);
  return next;
}
let workspaceAdoptUntil=0;
function markWorkspaceReorder(){workspaceAdoptUntil=Date.now()+5000;}
function loadWorkspaceOrder(){try{const value=JSON.parse(localStorage.getItem(ORDER_PREF));return Array.isArray(value)?value:null;}catch{return null;}}
function saveWorkspaceOrder(order){try{localStorage.setItem(ORDER_PREF,JSON.stringify(order));}catch{}}
function workspaceNumbers(items){
  const ids=(items||[]).map(item=>String(item.workspaceId));
  const stored=loadWorkspaceOrder();
  let adopt=false;
  // Only a pure permutation right after a native drag is adopted.
  if(stored&&workspaceAdoptUntil>Date.now()){
    const known=stored.filter(id=>ids.includes(id));
    if(known.length===ids.length&&known.join('|')!==ids.join('|')){adopt=true;workspaceAdoptUntil=0;}
  }
  const {order,numbers}=rankWorkspaces(stored,ids,adopt);
  if(ids.length&&JSON.stringify(order)!==JSON.stringify(stored))saveWorkspaceOrder(order);
  return numbers;
}
function moveWorkspace(id,beforeId){
  const order=moveInOrder(loadWorkspaceOrder()||[],String(id),beforeId==null?null:String(beforeId));
  saveWorkspaceOrder(order);return order;
}
// A drag inside the native tree never reaches the skin through React state, and the drop listeners
// that read it belong to the colour-strip layout. The rendered list is therefore the only witness
// of a reorder that the classic layout has: when a settled list carries exactly the ids the stored
// order already knows, in a different order, that is a reorder the user performed on screen and it
// is adopted so the numbers follow the list. A list that gained or lost an id is a create or a
// delete instead, and keeps the append-style numbering above, so the id sets must match first.
function nativeWorkspaceOrder(){
  return [...document.querySelectorAll('[data-slot="sidebar.workspaces"] [data-row-key^="workspace:"]')].map(row=>row.dataset.rowKey.slice(10));
}
function adoptNativeWorkspaceOrder(items){
  const ids=(items||[]).map(item=>String(item.workspaceId));
  if(ids.length<2)return false;
  const order=nativeWorkspaceOrder();
  if(order.length!==ids.length)return false;
  const rendered=new Set(order);
  if(rendered.size!==order.length||!ids.every(id=>rendered.has(id)))return false;
  const stored=loadWorkspaceOrder();
  if(!stored)return false;
  const known=stored.filter(id=>rendered.has(id));
  if(known.length!==ids.length||known.join('|')===order.join('|'))return false;
  saveWorkspaceOrder(order);
  return true;
}

// Placement on a half-strip grid (one row = half a strip): 001 starts the
// left column, the command block fills the first half-row on the right, so
// 002 sits exactly half a strip lower and the columns interlock.
function stripPlacement(index){
  return {column:index%2+1,row:index+1,span:2,lead:index===0};
}

// Strip activity from the native per-session status store: a pending approval/answer outranks a
// running turn, which outranks an unread completion. Sessions are matched by id; no content is read.
const WORKSPACE_ACTIVITY=Object.freeze(['attention','working','done']);
function sessionActivityRank(status){
  if(status?.pendingInteraction!==undefined)return 0;
  if(status?.running===true)return 1;
  if(status?.completionUnread===true)return 2;
  return WORKSPACE_ACTIVITY.length;
}
function workspaceActivity(items,statuses){
  const out={};
  for(const item of items||[]){
    let rank=WORKSPACE_ACTIVITY.length;
    for(const id of item?.sessionIds||[]){
      rank=Math.min(rank,sessionActivityRank(statuses?.get?.(id)));
      if(rank===0)break;
    }
    if(rank<WORKSPACE_ACTIVITY.length)out[String(item.workspaceId)]=WORKSPACE_ACTIVITY[rank];
  }
  return out;
}
// The status service arrives through a deferred inject; until then strips simply show no activity.
const EMPTY_STATUS=new Map();
function createStatusRelay(){
  const listeners=new Set();let source=null,release=null;
  const emit=()=>{for(const listener of listeners)listener();};
  return {
    getSnapshot:()=>source?.getSnapshot?.()??EMPTY_STATUS,
    subscribe(listener){listeners.add(listener);return()=>listeners.delete(listener);},
    attach(next){release?.();release=null;source=next?.getSnapshot&&next?.subscribe?next:null;if(source)release=source.subscribe(emit);emit();}
  };
}
const idleStatusSource={getSnapshot:()=>EMPTY_STATUS,subscribe:()=>()=>{}};

function fallbackName(item){return item?.title||item?.name||item?.path?.split(/[\\/]/).filter(Boolean).at(-1)||'—';}
function nextSidebarList(){
  const frame=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node=>!node.closest('[data-acid-motion-owned]'));
  return frame?.querySelector(moduleSelector('[data-slot="sidebar.workspaces"] .GAkraW_list'))??null;
}
function nativeCommands(){
  const root=document.querySelector(moduleSelector('.mP3x-q_frame .wtg9ga_root'));
  if(!root)return [];
  const start=root.querySelector(moduleSelector('.wtg9ga_newSession'));
  const panels=[...root.querySelectorAll(moduleSelector('.wtg9ga_panelList .wtg9ga_panelRow:not(.wtg9ga_moreAnchor *)'))];
  return [start,...panels].filter(Boolean).slice(0,3);
}
function sessionRows(group){
  return [...group.querySelectorAll('[data-row-key^="session:"][role="treeitem"]')].map(row=>({
    key:row.dataset.rowKey,row,title:row.querySelector(moduleSelector('.wnFoaW_title'))?.textContent||'—',time:row.querySelector(moduleSelector('.wnFoaW_time'))?.textContent||'',selected:row.getAttribute('aria-selected')==='true'
  }));
}

// Collapse / expand: the strips fold into thin lines (and unfold back) as flat colour blocks while
// the column eases between 113px and 18px (--acid-side-w in CSS). No mask and no page snapshot:
// capture() records where every workspace sits before the switch, play() flies a flat block from
// there to where the same workspace sits after it, then hands over to the real strip or line.
const RAIL_MORPH_EASE='cubic-bezier(.7,0,.2,1)';
function createRailMorph(){
  let snap=null,strips=null,stop=null;
  const speed=()=>{
    const value=document.documentElement.getAttribute('data-industrial-motion');
    if(value==='off'||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return 0;
    return value==='quiet'?.35:1;
  };
  const owned=node=>node.closest('[data-acid-motion-owned]');
  function collect(mode){
    if(mode==='thin')return [...document.querySelectorAll('.acid-thin-rail .acid-thin-line[data-ws]')].filter(node=>!owned(node))
      .map(node=>({id:node.dataset.ws,node,box:node.closest('.acid-thin-rail')}));
    return [...document.querySelectorAll('[data-acid-ws-strip]')].filter(node=>!owned(node))
      .map(node=>({id:node.querySelector('[data-row-key^="workspace:"]')?.dataset.rowKey.slice(10),node,box:node.parentElement})).filter(entry=>entry.id);
  }
  function visible(rect,box){return rect.width>0&&rect.height>0&&rect.bottom>box.top&&rect.top<box.bottom;}
  function capture(){
    const mode=document.documentElement.getAttribute('data-acid-sidebar');
    if((mode!=='next'&&mode!=='thin')||!speed())return;
    // Once the host has flipped to collapsed, its own collapsed layout has already squeezed the
    // strips; measuring them now would overwrite the real positions with the squeezed ones.
    const main=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node=>!owned(node));
    if(mode==='next'&&main?.hasAttribute('data-sidebar-collapsed'))return;
    const items=new Map();
    for(const entry of collect(mode)){
      const rect=entry.node.getBoundingClientRect();
      if(visible(rect,(entry.box??entry.node).getBoundingClientRect()))items.set(entry.id,{rect,color:getComputedStyle(entry.node).backgroundColor});
    }
    // Native collapse can empty the strip list before our observer runs; keep the earlier capture.
    if(!items.size)return;
    snap={mode,time:performance.now(),items};
    // The last good strip layout stays as a fallback (e.g. a collapse whose key press never reached the page).
    if(mode==='next')strips=snap;
  }
  function play(mode){
    const fresh=snap&&snap.mode!==mode&&performance.now()-snap.time<=1500?snap:null;
    const from=fresh??(mode==='thin'?strips:null);snap=null;stop?.();
    const scale=speed();
    if(!scale||!from||from.mode===mode)return;
    const duration=Math.round(460*scale),root=document.documentElement;
    const layer=document.createElement('div');layer.className='acid-rail-morph';layer.dataset.acidMotionOwned='';layer.setAttribute('aria-hidden','true');
    const animations=[];let longest=duration;
    const hand=(node,total,landing)=>{const animation=node.animate?.([{opacity:0},{opacity:0,offset:landing},{opacity:1}],{duration:total,easing:'linear'});if(animation)animations.push(animation);};
    collect(mode).forEach((entry,i)=>{
      const rect=entry.node.getBoundingClientRect(),source=from.items.get(entry.id);
      const delay=Math.round(Math.min(i*16,128)*scale),total=duration+delay;longest=Math.max(longest,total);
      // The real strip or line stays hidden until its block lands, then takes over (labels appear).
      hand(entry.node,total,(delay+duration*.84)/total);
      if(!source||!visible(rect,(entry.box??entry.node).getBoundingClientRect()))return;
      const ghost=document.createElement('span');ghost.className='acid-rail-ghost';
      Object.assign(ghost.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
      layer.append(ghost);
      const color=getComputedStyle(entry.node).backgroundColor;
      const start=`translate(${source.rect.left-rect.left}px,${source.rect.top-rect.top}px) scale(${source.rect.width/rect.width},${source.rect.height/rect.height})`;
      const animation=ghost.animate?.([
        {transform:start,backgroundColor:source.color,opacity:1,easing:RAIL_MORPH_EASE},
        {transform:'none',backgroundColor:color,opacity:1,offset:.84},
        {transform:'none',backgroundColor:color,opacity:0}
      ],{duration,delay,fill:'backwards'});
      if(animation)animations.push(animation);
    });
    // The expand key has no partner; it fades in with the lines.
    if(mode==='thin')for(const node of document.querySelectorAll('.acid-thin-rail .acid-thin-expand'))hand(node,duration,.6);
    document.body.append(layer);root.setAttribute('data-acid-rail-morph',mode);
    const timer=setTimeout(()=>stop?.(),longest+40);
    stop=()=>{clearTimeout(timer);for(const animation of animations)animation.cancel();layer.remove();if(root.getAttribute('data-acid-rail-morph')===mode)root.removeAttribute('data-acid-rail-morph');stop=null;};
  }
  return {capture,play,cancel(){snap=strips=null;stop?.();}};
}
const railMorph=createRailMorph();

const COMMAND_ICONS={
  new:'M8 3v10M3 8h10',
  plugins:'M3 5.5h2.6a1.6 1.6 0 1 1 3.2 0H11.5V8a1.6 1.6 0 1 1 0 3.2V13.5H8.8a1.6 1.6 0 1 0-3.2 0H3V10.8a1.6 1.6 0 1 0 0-3.2Z',
  automations:'M8 2.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11ZM8 5v3.2l2.2 1.4',
  rail:'M4 2.5v11M13 8H7.5M10 5L7 8l3 3'
};
function CommandStack({tick,t,toggleSidebar}){
  const commands=nativeCommands();
  const icon=d=>h('svg',{width:16,height:16,viewBox:'0 0 16 16',fill:'none',stroke:'currentColor',strokeWidth:1.3,strokeLinecap:'square','aria-hidden':true},h('path',{d}));
  // Fourth key: fold the strips down to one colour line per workspace (the native Ctrl+B toggle).
  const collapse=toggleSidebar?h('button',{key:'rail',type:'button',className:'acid-ws-command','data-command':'rail','aria-label':t?.('ws.collapse'),title:t?.('ws.collapse'),onClick:()=>{railMorph.capture();toggleSidebar();}},icon(COMMAND_ICONS.rail)):null;
  return h('div',{className:'acid-ws-commands',role:'group','aria-label':'commands','data-tick':tick},...commands.map((button,i)=>{
    const kind=['new','plugins','automations'][i];
    const label=button.querySelector(moduleSelector('.wtg9ga_newSessionLabel,.wtg9ga_panelTitle'))?.textContent||button.getAttribute('aria-label')||kind;
    const active=button.getAttribute('aria-current')==='page'||button.classList.contains(moduleClass('wtg9ga_panelActive'));
    return h('button',{key:i,type:'button',className:'acid-ws-command','data-command':kind,'aria-pressed':i?active:undefined,'aria-label':label,title:label,
      onClick:()=>{button.click();}},icon(COMMAND_ICONS[kind]));
  }),collapse);
}

// Collapsed NEXT sidebar: the native collapsed rail is replaced by one thin line per workspace.
// Lines are grey until hovered or current; hovering previews that workspace's colour across the
// whole skin and shows a small name tag, clicking opens it. Native rows are not needed here.
function ThinRail({items,numbers,identity,marks={},workspaceId,activity,onPick,onPreview,toggleSidebar,t}){
  const [host,setHost]=React.useState(null),[tip,setTip]=React.useState(null),timer=React.useRef(0);
  React.useLayoutEffect(()=>{
    let frame=0;
    const find=()=>{frame=0;const main=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node=>!node.closest('[data-acid-motion-owned]'));
      const next=main?.querySelector(moduleSelector('.mP3x-q_sidebarCol'))??null;setHost(previous=>previous===next?previous:next);};
    const observer=new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(find);});
    observer.observe(document.body,{childList:true,subtree:true});find();
    return()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame);};
  },[]);
  React.useEffect(()=>()=>{clearTimeout(timer.current);onPreview?.(null);},[]);
  // Fold: the strips captured before the collapse fly into these lines.
  React.useLayoutEffect(()=>{if(host)railMorph.play('thin');},[host]);
  const ordered=[...items].sort((a,b)=>(numbers?.[String(a.workspaceId)]??1e9)-(numbers?.[String(b.workspaceId)]??1e9));
  const enter=(event,entry)=>{
    clearTimeout(timer.current);const rect=event.currentTarget.getBoundingClientRect();
    setTip({...entry,top:rect.top+rect.height/2,left:rect.right});
    timer.current=setTimeout(()=>onPreview?.(entry.color,entry.id),90);
  };
  const leave=()=>{clearTimeout(timer.current);setTip(null);timer.current=setTimeout(()=>onPreview?.(null),150);};
  if(!host)return null;
  return createPortal(h('nav',{className:'acid-thin-rail','aria-label':t('workspace')},
    h('button',{type:'button',className:'acid-thin-expand','aria-label':t('ws.expand'),title:t('ws.expand'),onClick:()=>{railMorph.capture();toggleSidebar?.();}},h('span',{'aria-hidden':true},'»')),
    ...ordered.map((item,i)=>{
      const id=String(item.workspaceId),number=formatWorkspaceIndex(numbers?.[id]??i+1),name=fallbackName(item),color=identity[id]||IDENTITY_COLORS[i%IDENTITY_COLORS.length],state=activity[id],current=id===String(workspaceId);
      const entry={id,number,name,color,state,mark:marks[id]};
      return h('button',{key:id,type:'button',className:'acid-thin-line','data-ws':id,'data-active':current?'':undefined,'data-status':state,'aria-current':current?'true':undefined,
        style:{'--acid-ws-id':color},'aria-label':`${number} ${name}${state?` · ${t(`ws.${state}`)}`:''}`,
        onPointerEnter:event=>enter(event,entry),onPointerLeave:leave,onFocus:event=>enter(event,entry),onBlur:leave,
        onClick:()=>{leave();onPick(id);}});
    }),
    tip?h('div',{className:'acid-thin-tip',role:'tooltip',style:{top:tip.top+'px',left:tip.left+8+'px','--acid-ws-id':tip.color}},h(WorkspaceMark,{mark:tip.mark,state:tip.state,className:'acid-thin-tip-mark'}),h('span',{className:'acid-thin-tip-text'},h('b',null,tip.number),h('span',null,tip.name),tip.state?h('span',{className:'acid-thin-tip-state'},t(`ws.${tip.state}`)):null)):null),host);
}
// Workspace-list tools (search, view options, add workspace) do not fit the
// 113px rail; they are proxied from the MORE drawer. Natives stay mounted.
function DrawerTools(){
  const [,force]=React.useState(0);
  React.useEffect(()=>{const id=setTimeout(()=>force(x=>x+1),400);return()=>clearTimeout(id);},[]);
  const buttons=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame [data-slot="sidebar.workspaces"] .GAkraW_sectionHeader button'))];
  if(!buttons.length)return null;
  return h('div',{className:'acid-drawer-tools',role:'group'},...buttons.map((button,i)=>{
    const label=button.getAttribute('aria-label')||'';
    return h('button',{key:i,type:'button',className:'acid-drawer-tool','aria-label':label,title:label,onClick:()=>button.click()},
      h('span',{className:'acid-drawer-tool-icon','aria-hidden':true,dangerouslySetInnerHTML:{__html:button.querySelector('svg')?.outerHTML||''}}),h('span',null,label));
  }));
}

// The native drag state is only needed for a committed drop. Its rows are hidden,
// so use their midpoint to communicate the side chosen on the visible proxy.
function dropNativeSession(source,target,side){
  const dataTransfer=new DataTransfer();
  const dispatch=(row,type,clientY=0)=>row.dispatchEvent(new DragEvent(type,{bubbles:true,cancelable:true,dataTransfer,clientY}));
  flushSync(()=>dispatch(source,'dragstart'));
  try{
    const rect=target.getBoundingClientRect();
    const midpoint=rect.top+rect.height/2;
    dispatch(target,'drop',side==='before'?Math.floor(midpoint)-1:Math.ceil(midpoint));
  }finally{
    dispatch(source,'dragend');
  }
}

function WorkspaceFlyout({state,color,custom,onColor,t,onEnter,onLeave,onClose,motion,statuses=EMPTY_STATUS}){
  const ref=React.useRef(null);
  const [rows,setRows]=React.useState(()=>sessionRows(state.group));
  const dragged=React.useRef(null);
  const [marker,setMarker]=React.useState(null);
  const listRef=React.useRef(null);
  const [more,setMore]=React.useState(0);
  // Rows below the fold, so the list can advertise that it scrolls and hide the hint at the end.
  React.useLayoutEffect(()=>{
    const list=listRef.current;if(!list)return;
    const measure=()=>{
      const bottom=list.scrollTop+list.clientHeight;let count=0;
      for(const row of list.children)if(row.offsetTop+12>bottom)count++;
      setMore(count);
    };
    measure();
    list.addEventListener('scroll',measure,{passive:true});
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;observer?.observe(list);
    return()=>{list.removeEventListener('scroll',measure);observer?.disconnect();};
  },[rows.length]);
  React.useEffect(()=>{
    const refresh=()=>setRows(sessionRows(state.group));refresh();
    const observer=new MutationObserver(refresh);
    observer.observe(state.group,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-selected','aria-expanded','draggable']});
    return()=>observer.disconnect();
  },[state.group]);
  // Reuse the skin's own four-colour wipe, sideways like the sidebar itself.
  React.useLayoutEffect(()=>{if(ref.current)activeAcceptedMotion?.mask(ref.current,{kind:'hover',direction:'left-right'});},[]);
  const place=state.anchor;
  const top=Math.max(8,place.top),bottom=Math.max(8,window.innerHeight-place.bottom);
  const up=top+380>window.innerHeight&&bottom<top;
  const offset=up?bottom:top;
  const style={left:place.left+'px',[up?'bottom':'top']:offset+'px',maxHeight:`min(480px, calc(100vh - ${offset+8}px))`,'--acid-ws-id':color};
  const create=state.group.querySelector(moduleSelector('.wnFoaW_projectRow .wnFoaW_rowActions button[aria-keyshortcuts]'));
  const overflow=state.group.querySelector(':scope > button[data-row-key^="overflow:"]');
  const overflowLabel=overflow?.textContent.trim();
  const expanded=overflow?.getAttribute('aria-expanded')==='true';
  const hidden=!expanded&&overflowLabel?.match(/\d+/)?.[0];
  const open=(entry)=>{motion()?.captureStage();entry.row.click();onClose();};
  const stopDrag=()=>{dragged.current=null;setMarker(null);};
  const dropSide=(event,entry)=>{
    const source=dragged.current,target=entry.row;
    if(!source?.isConnected||!source.draggable||!target.isConnected||source===target)return;
    const group=moduleSelector('.GAkraW_groupSection');
    if(source.closest(group)!==target.closest(group))return;
    const pin=moduleSelector('.wnFoaW_pinIndicator');
    if(Boolean(source.querySelector(pin))!==Boolean(target.querySelector(pin)))return;
    // The native provisional new-session row always stays first.
    if(!entry.time)return 'after';
    const rect=event.currentTarget.getBoundingClientRect();
    return event.clientY<rect.top+rect.height/2?'before':'after';
  };
  return createPortal(h('aside',{ref,className:'acid-ws-flyout','data-acid-motion-owned':'flyout','data-placement':up?'up':'down',style,role:'dialog','aria-label':`${state.number} ${state.name}`,onPointerEnter:onEnter,onPointerLeave:onLeave,onFocus:onEnter,onBlur:event=>{if(!event.currentTarget.contains(event.relatedTarget))onLeave();},onKeyDown:event=>{
      if(event.key==='Escape'){event.stopPropagation();onClose(true);return;}
      if((event.key==='PageDown'||event.key==='PageUp')&&listRef.current){event.preventDefault();const list=listRef.current;list.scrollTop+=(event.key==='PageDown'?1:-1)*Math.max(80,list.clientHeight*0.9);}
    }},
    h('header',{className:'acid-ws-fly-head'},
      h('span',{className:'acid-ws-fly-number'},state.number),
      h('span',{className:'acid-ws-fly-title'},h('strong',null,state.name),state.path?h('em',{title:state.path},state.path):null)),
    h('div',{className:'acid-ws-fly-meta'},h('span',null,`CONVERSATIONS ${String(rows.length).padStart(2,'0')}${hidden?` +${hidden}`:''}`),
      create?h('button',{type:'button',className:'acid-ws-fly-new','aria-label':create.getAttribute('aria-label'),title:create.getAttribute('aria-label'),onClick:()=>{motion()?.captureStage();create.click();onClose();}},h('b',{'aria-hidden':true},'+'),'NEW CHAT HERE'):null),
    rows.length?h('div',{className:'acid-ws-fly-body'},h('div',{ref:listRef,className:'acid-ws-fly-list',role:'list'},...rows.map(entry=>{
      const status=WORKSPACE_ACTIVITY[sessionActivityRank(statuses.get(entry.key.slice('session:'.length)))];
      const label=status?t(`ws.${status}`):undefined;
      return h('button',{key:entry.key,type:'button',role:'listitem',className:'acid-ws-fly-row','aria-current':entry.selected?'true':undefined,'aria-description':label,
        draggable:entry.row.draggable,'data-drop-side':marker?.row===entry.row?marker.side:undefined,
        onClick:()=>open(entry),onContextMenu:event=>{event.preventDefault();entry.row.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:event.clientX,clientY:event.clientY,button:2}));},
        onDragStart:event=>{
          if(!entry.row.draggable){event.preventDefault();return;}
          dragged.current=entry.row;
          event.dataTransfer.effectAllowed='move';
          event.dataTransfer.setData('application/x-acid-session',entry.key);
        },
        onDragOver:event=>{
          const side=dropSide(event,entry);
          if(!side)return;
          event.preventDefault();
          event.dataTransfer.dropEffect='move';
          setMarker(current=>current?.row===entry.row&&current.side===side?current:{row:entry.row,side});
        },
        onDragLeave:event=>{
          if(!event.currentTarget.contains(event.relatedTarget))setMarker(current=>current?.row===entry.row?null:current);
        },
        onDrop:event=>{
          const side=dropSide(event,entry);
          if(!side)return;
          event.preventDefault();event.stopPropagation();
          const source=dragged.current;
          stopDrag();
          dropNativeSession(source,entry.row,side);
        },
        onDragEnd:stopDrag},
        h('span',{className:'acid-ws-fly-dot','data-status':status,title:label,'aria-hidden':true}),
        h('span',{className:'acid-ws-fly-name'},entry.title),entry.time?h('span',{className:'acid-ws-fly-time'},entry.time):null);
    })),...(more>0?[h('span',{className:'acid-ws-fly-more','aria-hidden':true},`↓ ${more} MORE`)]:[])):
      h('p',{className:'acid-ws-fly-empty'},'NO CONVERSATIONS // —'),
    overflowLabel?h('button',{type:'button',className:'acid-ws-fly-overflow','aria-expanded':expanded,onClick:()=>overflow.click()},overflowLabel):null,
    h('div',{className:'acid-ws-color'},
      h('button',{type:'button',className:'acid-ws-color-bar','aria-label':t('ws.color')}),
      h('div',{className:'acid-ws-color-editor'},
        h(ColorField,{field:'ws.color',value:color,t,prefix:`acid-ws-${state.id}`,onColor}),
        h('button',{type:'button',className:'acid-ws-color-reset',disabled:!custom,onClick:()=>onColor(null)},t('ws.color.reset'))))),document.body);
}

function SidebarNext({items,numbers,workspaceId,colors={},markChoices={},colorSet='neon',onColor,onPick,onPreview,t,motion,toggleSidebar,statusSource=idleStatusSource}){
  const [list,setList]=React.useState(null),[tick,setTick]=React.useState(0),[fly,setFly]=React.useState(null),[collapsed,setCollapsed]=React.useState(false);
  const timers=React.useRef({}),flyRef=React.useRef(null),expanded=React.useRef(new Set());
  flyRef.current=fly;
  const ids=items.map(item=>String(item.workspaceId));
  const identity=React.useMemo(()=>workspaceIdentity(ids,numbers,colors),[ids.join('|'),JSON.stringify(numbers||{}),colors,colorSet]);
  const marks=React.useMemo(()=>workspaceMarks(ids,numbers,markChoices),[identity,markChoices]);
  const byId=React.useMemo(()=>new Map(items.map((item,i)=>[String(item.workspaceId),{item,index:i}])),[items]);
  const statuses=React.useSyncExternalStore(statusSource.subscribe,statusSource.getSnapshot,statusSource.getSnapshot);
  const activity=React.useMemo(()=>workspaceActivity(items,statuses),[items,statuses]);
  const live=React.useRef({});live.current={identity,byId,onPick,workspaceId,numbers};
  // Locate the native workspace tree in the main frame.
  React.useLayoutEffect(()=>{
    let frame=0,signature='';
    const sync=()=>{
      frame=0;const next=nextSidebarList();setList(previous=>previous===next?previous:next);
      const main=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node=>!node.closest('[data-acid-motion-owned]'));
      setCollapsed(!!main?.hasAttribute('data-sidebar-collapsed'));
      const groups=next?next.querySelectorAll(moduleSelector(':scope > .GAkraW_groupSection')).length:0;
      const value=groups+'|'+(next?.childElementCount??0)+'|'+nativeCommands().map(button=>button.className+(button.textContent||'')).join('/');
      if(value!==signature){signature=value;setTick(x=>x+1);}
    };
    // Collapse/expand is applied in the same task as the native flip (flushSync), so no frame
    // paints the native collapsed rail or an empty column between the two layouts.
    let folded=null;
    const flipped=()=>{const main=[...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node=>!node.closest('[data-acid-motion-owned]'));const value=!!main?.hasAttribute('data-sidebar-collapsed');const changed=folded!==null&&value!==folded;folded=value;return changed;};
    const observer=new MutationObserver(()=>{
      if(flipped()){if(frame){cancelAnimationFrame(frame);frame=0;}railMorph.capture();flushSync(sync);return;}
      if(!frame)frame=requestAnimationFrame(sync);
    });
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-sidebar-collapsed','data-row-key']});
    // Ctrl+B or any pointer press may collapse the sidebar: record the strips while they still exist.
    const before=event=>{if(event.type==='pointerdown'||((event.ctrlKey||event.metaKey)&&event.key?.toLowerCase()==='b'))railMorph.capture();};
    window.addEventListener('pointerdown',before,true);window.addEventListener('keydown',before,true);
    flipped();sync();return()=>{observer.disconnect();window.removeEventListener('pointerdown',before,true);window.removeEventListener('keydown',before,true);railMorph.cancel();if(frame)cancelAnimationFrame(frame);document.documentElement.removeAttribute('data-acid-sidebar');};
  },[]);
  // Two widths: the 113px strips, or (native collapse / Ctrl+B) one thin colour line per workspace.
  // A flyout belongs to the strips, so collapsing closes it.
  React.useEffect(()=>{if(collapsed)timers.current.api?.close?.();},[collapsed]);
  // Hovering a strip opens its flyout; while it is open the whole skin previews that colour.
  const previewColor=fly?identity[fly.id]??null:null;
  React.useEffect(()=>{if(!collapsed)onPreview?.(previewColor,fly?.id);},[previewColor,fly?.id,collapsed]);
  React.useEffect(()=>()=>onPreview?.(null),[]);
  const groups=list?[...list.children].filter(node=>node.classList?.contains(moduleClass('GAkraW_groupSection'))&&node.querySelector(':scope [data-row-key^="workspace:"]')):[];
  const active=groups.length>0;
  const unfold=React.useRef(false);
  React.useLayoutEffect(()=>{if(collapsed)unfold.current=true;},[collapsed]);
  // Arrange strips and paint identity colours on every render of the tree.
  React.useLayoutEffect(()=>{
    const root=document.documentElement;
    // Collapsed: the thin line rail owns the sidebar column (ThinRail); the strips stay unpainted.
    if(collapsed){if(root.getAttribute('data-acid-sidebar')!=='thin')root.setAttribute('data-acid-sidebar','thin');return;}
    if(!list||!active){root.removeAttribute('data-acid-sidebar');return;}
    if(root.getAttribute('data-acid-sidebar')!=='next')root.setAttribute('data-acid-sidebar','next');
    list.setAttribute('data-acid-ws-grid','');
    groups.forEach((group,k)=>{
      const row=group.querySelector('[data-row-key^="workspace:"]'),id=row.dataset.rowKey.slice(10),i=(numbers?.[id]??k+1)-1;
      const place=stripPlacement(i),color=identity[id]||IDENTITY_COLORS[i%IDENTITY_COLORS.length];
      const count=byId.get(id)?.item.sessionIds?.length??sessionRows(group).length;
      group.style.gridColumn=String(place.column);group.style.gridRow=`${place.row} / span ${place.span}`;
      group.style.setProperty('--acid-ws-id',color);group.style.setProperty('--acid-ws-id-fore',identityInk(color,!!colors[id]));
      group.style.setProperty('--acid-ws-fill',Math.min(1,count/12).toFixed(3));
      group.dataset.acidWsStrip=place.lead?'lead':'strip';group.dataset.acidWsCount=row.dataset.acidCount=String(count).padStart(2,'0');
      if(id===String(workspaceId))group.dataset.acidWsActive='';else delete group.dataset.acidWsActive;
      const state=activity[id];if(state)group.dataset.acidWsStatus=state;else delete group.dataset.acidWsStatus;
      // Native rows are not focusable; give each strip a tab stop so focus opens its card.
      if(row.getAttribute('tabindex')!=='0'){row.setAttribute('tabindex','0');row.dataset.acidTab='';}
      row.setAttribute('aria-label',`${formatWorkspaceIndex(i+1)} ${row.querySelector(moduleSelector('.wnFoaW_title'))?.textContent||fallbackName(byId.get(id)?.item)}${state?` · ${t(`ws.${state}`)}`:''}`);
      const item=byId.get(id)?.item,title=row.querySelector(moduleSelector('.wnFoaW_title')),fallback=item?.title||item?.name||item?.path?.split(/[\\/]/).filter(Boolean).at(-1)||'—';
      if(title&&title.dataset.acidFallback!==fallback)title.dataset.acidFallback=fallback;

    });
    // Unfold: the lines captured before the expand fly out into these strips.
    if(unfold.current){unfold.current=false;railMorph.play('next');}
    else railMorph.capture();
  });
  React.useEffect(()=>()=>{
    if(!list)return;list.removeAttribute('data-acid-ws-grid');
    for(const group of list.querySelectorAll('[data-acid-ws-strip]')){
      for(const name of ['grid-column','grid-row','--acid-ws-id','--acid-ws-id-fore','--acid-ws-fill'])group.style.removeProperty(name);
      delete group.dataset.acidWsStrip;delete group.dataset.acidWsCount;delete group.dataset.acidWsActive;delete group.dataset.acidWsStatus;const row=group.querySelector('[data-row-key^="workspace:"]');if(row){if(row.dataset.acidTab!==undefined){row.removeAttribute('tabindex');delete row.dataset.acidTab;}row.removeAttribute('aria-label');delete row.dataset.acidCount;const title=row.querySelector(moduleSelector('.wnFoaW_title'));if(title)delete title.dataset.acidFallback;}
    }
  },[list]);
  // Interaction: strips open their workspace; hover/focus opens the flyout.
  React.useEffect(()=>{
    if(!list||!active)return;
    const clear=name=>{clearTimeout(timers.current[name]);timers.current[name]=undefined;};
    const cancelOpen=()=>{clear('open');timers.current.pending=undefined;};
    const restore=group=>{if(group&&expanded.current.has(group)){expanded.current.delete(group);const row=group.querySelector('[data-row-key^="workspace:"]');if(row?.getAttribute('aria-expanded')==='true')row.click();}};
    const close=()=>{cancelOpen();clear('close');const current=flyRef.current;if(current){restore(current.group);current.group.removeAttribute('data-acid-ws-open');}setFly(null);};
    const open=group=>{
      cancelOpen();clear('close');
      const row=group.querySelector('[data-row-key^="workspace:"]');if(!row||row.classList.contains(moduleClass('wnFoaW_menuOpen')))return;
      const id=row.dataset.rowKey.slice(10),{identity,byId}=live.current;
      if(flyRef.current?.group===group)return;
      if(flyRef.current){restore(flyRef.current.group);flyRef.current.group.removeAttribute('data-acid-ws-open');}
      if(row.getAttribute('aria-expanded')==='false'){expanded.current.add(group);row.click();}
      const rect=group.getBoundingClientRect();
      const entry=byId.get(id);const index=live.current.numbers?.[id]??(entry?entry.index+1:groups.indexOf(group)+1);
      group.setAttribute('data-acid-ws-open','');
      setFly({group,id,color:identity[id]||IDENTITY_COLORS[0],number:row.getAttribute('data-acid-ordinal')||formatWorkspaceIndex(index),
        name:row.querySelector(moduleSelector('.wnFoaW_title'))?.textContent||entry?.item.title||entry?.item.name||'—',path:entry?.item.path||'',anchor:{top:rect.top,bottom:rect.bottom,left:rect.right}});
    };
    // Give the pointer time to cross neighbouring strips on its way to the flyout.
    const schedule=(group,delay=flyRef.current?350:90)=>{
      clear('close');if(flyRef.current?.group===group){cancelOpen();return;}
      if(delay&&timers.current.pending===group)return;
      clear('open');timers.current.pending=group;
      timers.current.open=setTimeout(()=>open(group),delay);
    };
    const leave=()=>{cancelOpen();clear('close');timers.current.close=setTimeout(()=>{if(!document.activeElement?.closest('.acid-ws-flyout'))close();},200);};
    const groupOf=node=>node?.closest?.('[data-acid-ws-strip]');
    const over=event=>{if(event.target.closest?.(moduleSelector('.wnFoaW_rowActions'))){leave();return;}const group=groupOf(event.target);if(group&&list.contains(group))schedule(group);};
    const out=event=>{const from=groupOf(event.target),to=groupOf(event.relatedTarget);if(from&&from!==to&&!event.relatedTarget?.closest?.('.acid-ws-flyout'))leave();};
    const focus=event=>{if(event.target.closest?.(moduleSelector('.wnFoaW_rowActions'))){close();return;}const group=groupOf(event.target);if(group)schedule(group,0);};
    const pick=event=>{
      if(!event.isTrusted)return;
      const row=event.target.closest?.('[data-row-key^="workspace:"]');
      if(!row||!list.contains(row)||event.target.closest(moduleSelector('.wnFoaW_rowActions')))return;
      if(event.type==='keydown'&&event.key==='ArrowRight'){event.preventDefault();event.stopPropagation();open(row.closest('[data-acid-ws-strip]'));setTimeout(()=>document.querySelector('.acid-ws-flyout .acid-ws-fly-row,.acid-ws-flyout button')?.focus(),30);return;}
      if(event.type==='keydown'&&!['Enter',' '].includes(event.key))return;
      event.preventDefault();event.stopPropagation();close();
      live.current.onPick(row.dataset.rowKey.slice(10));
    };
    list.addEventListener('pointerover',over);list.addEventListener('pointerout',out);list.addEventListener('focusin',focus);
    list.addEventListener('click',pick,true);list.addEventListener('keydown',pick,true);
    const dropped=event=>{if(!event.target.closest?.('[data-row-key^="session:"]'))markWorkspaceReorder();};
    list.addEventListener('drop',dropped,true);list.addEventListener('dragend',dropped,true);
    timers.current.api={enter:()=>{cancelOpen();clear('close');},leave,close};
    const scroll=()=>{close();railMorph.capture();};list.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);
    return()=>{list.removeEventListener('pointerover',over);list.removeEventListener('pointerout',out);list.removeEventListener('focusin',focus);
      list.removeEventListener('click',pick,true);list.removeEventListener('keydown',pick,true);list.removeEventListener('drop',dropped,true);list.removeEventListener('dragend',dropped,true);list.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);close();};
  },[list,active]);
  if(collapsed)return h(ThinRail,{items,numbers,identity,marks,workspaceId,activity,onPick,onPreview,toggleSidebar,t});
  if(!list||!active)return null;
  const api=timers.current.api||{enter(){},leave(){},close(){}};
  // One mark per strip, portalled after the native row (CSS keeps every other child hidden).
  const stripMarks=groups.map(group=>{const id=group.querySelector('[data-row-key^="workspace:"]')?.dataset.rowKey.slice(10);return id&&marks[id]?createPortal(h(WorkspaceMark,{mark:marks[id],state:activity[id]}),group,'mark:'+id):null;});
  return h(React.Fragment,null,createPortal(h(CommandStack,{tick,t,toggleSidebar}),list),
    fly&&byId.has(fly.id)?h(WorkspaceFlyout,{key:fly.id,state:fly,color:identity[fly.id],custom:!!colors[fly.id],onColor:color=>onColor(fly.id,color),t,motion,statuses,onEnter:()=>api.enter(),onLeave:()=>api.leave(),onClose:refocus=>{api.close();if(refocus)fly.group.querySelector('[data-row-key^="workspace:"]')?.focus();}}):null,
    ...stripMarks);
}

    // Visual positions are continuous; provider selections remain advertised enum IDs.
const maxKinds = ['tremor', 'afterimage', 'rupture'];

function createMaxEpisode(random = Math.random) {
  let selected = null, previousMode;
  return {
    update(amount, mode = 'random') {
      if (!(amount > 0)) { selected = null; previousMode = mode; return null; }
      if (selected === null || mode !== previousMode) {
        selected = mode === 'random'
          ? maxKinds[Math.min(2, Math.max(0, Math.floor(random() * 3)))]
          : maxKinds.includes(mode) ? mode : 'tremor';
      }
      previousMode = mode;
      return selected;
    }
  };
}

function effortVisual(levels, value) {
  const end = Math.max(0, levels.length - 1), number = Number(value);
  const index = Number.isFinite(number) ? Math.max(0, Math.min(end, number)) : 0;
  const nearest = Math.round(index), lower = Math.floor(index), upper = Math.ceil(index);
  const label = lower === upper ? levels[lower]?.name : `${levels[lower]?.name} → ${levels[upper]?.name}`;
  const max = levels.findIndex(level => String(level.id ?? '').toLowerCase() === 'max');
  const high = levels.findIndex(level => String(level.id ?? '').toLowerCase() === 'high');
  const start = high >= 0 && high < max ? high : Math.max(0, max - 1);
  const progress = max < 0 ? 0 : max === start ? (index === max ? 1 : 0)
    : Math.max(0, Math.min(1, (index - start) / (max - start)));
  return { index, nearest, position: end ? index / end : 1, label,
    amount: progress * progress * (3 - 2 * progress) };
}

function selectionIdentity(current) {
  return JSON.stringify([current?.provider, current?.model, current?.reasoningEffort]);
}

function createMaxBerserkRuntime() {
const highPosition = .667;
const thirdRoundStorageKey = 'harness-motion-gallery:feedback:r3:v1';
const berserkCandidates = [
  { id: '11-H', kind: 'tremor', name: '同频震颤', code: 'SYNCHRONIZED / TREMBLE',
    note: '轨道和滑块一起震颤，错开的双层重影逐渐变浓。', detail: '整体抖动 / 短距离重影 / 紧绷蓄力' },
  { id: '11-I', kind: 'afterimage', name: '残像追赶', code: 'AFTERIMAGE / RUSH',
    note: '滑块拉出多层延迟残像，速度线随着充能逐渐展开。', detail: '长距离拖影 / 多层残像 / 高速失控' },
  { id: '11-J', kind: 'rupture', name: '错帧暴走', code: 'FRAME OFFSET / BERSERK',
    note: '轨道和滑块分片错位，叠出漫画式的震动重影。', detail: '分片震动 / 错位重影 / 撕裂爆发' },
];

function clampPosition(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(1, number)) : 0;
}

function motionAmount(position) {
  const progress = Math.max(0, (clampPosition(position) - highPosition) / (1 - highPosition));
  return progress * progress * (3 - 2 * progress);
}

function positionLabel(position) {
  const p = clampPosition(position);
  if (p < .0005) return 'LOW';
  if (p < 1 / 3 - .0005) return 'LOW → MED';
  if (p <= 1 / 3 + .0005) return 'MED';
  if (p < highPosition - .0005) return 'MED → HIGH';
  if (p <= highPosition + .0005) return 'HIGH';
  return p < .9995 ? 'HIGH → MAX' : 'MAX';
}

function normalizeThirdRound(raw) {
  const result = { schema: 3, scores: {}, notes: {}, max: '', overall: '' };
  if (!raw || typeof raw !== 'object') return result;
  for (const candidate of berserkCandidates) {
    const score = raw.scores?.[candidate.id];
    if (Number.isInteger(score) && score >= 1 && score <= 5) result.scores[candidate.id] = score;
    if (typeof raw.notes?.[candidate.id] === 'string') result.notes[candidate.id] = raw.notes[candidate.id].slice(0, 2000);
  }
  if (berserkCandidates.some(candidate => candidate.id === raw.max)) result.max = raw.max;
  if (typeof raw.overall === 'string') result.overall = raw.overall.slice(0, 4000);
  return result;
}

function thirdRoundText(raw, preferences = { speed: 1, intensity: 1.4 }) {
  const result = normalizeThirdRound(raw);
  const intensity = { 1: '标准', 1.4: '增强', 1.8: '极强' }[preferences.intensity] || '增强';
  return ['Harness 第三轮 Max 动效打分表', '版本：3.1 / 连续滑块 / High → Max 渐变 / 震动重影',
    '已确认：第二轮 10 项动效均为 5/5，继续保留；01 开屏保持当前版本。',
    '本轮只比较 Max。第二轮 11-D/E/F/G 全部为 1/5，无首选。',
    '评分：1 不想使用 / 2 不喜欢 / 3 可接受 / 4 喜欢 / 5 非常喜欢',
    `播放速度：${preferences.speed}×（最终节奏：1×）`, `抖动幅度：${intensity}`, `Max 首选：${result.max || '____'}`, '',
    '第三轮定稿：H/I/J 均获 5 分；去掉暴走强度仪表，重影跟随项目调色盘。',
    `菜单默认随机三选一；单次蓄力保持同一方案，允许连续重复。当前调色盘：${preferences.palette || 'acid'}`, '',
    ...berserkCandidates.flatMap(candidate => [`${candidate.id} ${candidate.name}　评分：${result.scores[candidate.id] || '__'}/5`,
      `  方案：${candidate.note}`, `  备注：${result.notes[candidate.id] || '________________'}`, '']),
    `整体建议：${result.overall || '________________'}`, '',
    '可直接回复方案编号、幅度，或发送这份填好的文件。'].join('\r\n');
}


const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const controllers = new Set(), owners = new WeakMap();
let paused = false;
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const owner = owners.get(entry.target);
    if (owner) { owner.visible = entry.isIntersecting; owner.sync(); }
  }
}, { threshold: 0 });
const noise = (t, seed = 0) => Math.sin(t * 2.13 + seed * 17.37) * .58 + Math.sin(t * 3.71 + seed * 5.19) * .42;
const fract = value => value - Math.floor(value);
const blend = (a, b, p) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - p) + parseInt(b.slice(i, i + 2), 16) * p).toString(16).padStart(2, '0')).join('');
const rgba = (hex, alpha) => `rgba(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(',')},${alpha})`;

function berserkMarkup(label, position = 1) {
  return `<div class="berserk-surface"><div class="berserk-heading"><span>REASONING / CONTINUOUS</span><b class="berserk-value">MAX</b></div>
    <div class="berserk-rail"><input type="range" min="0" max="100" step="0.1" value="${clampPosition(position) * 100}" aria-label="${label}" aria-describedby="continuous-guide"></div>
    <div class="berserk-labels" aria-hidden="true"><span>LOW</span><span>MED</span><span>HIGH</span><span>MAX</span></div>
    <div class="berserk-stage"><span class="berserk-status">MAX / 持续暴走</span><output class="berserk-position" aria-live="off">位置 100.0%</output></div></div>`;
}

function attachBerserk(host, kind, preferences = {}) {
  const surface = host.matches('.berserk-surface') ? host : host.querySelector('.berserk-surface');
  const input = surface.querySelector('input[type=range]'), canvas = document.createElement('canvas');
  canvas.className = 'berserk-canvas'; canvas.setAttribute('aria-hidden', 'true');
  (preferences.canvasHost || surface).prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); surface.dataset.motionState = 'unavailable'; return { setPosition() {}, sweep() {}, configure() {}, dispose() {} }; }
  const minimum = Number(input.min) || 0, maximum = Number(input.max), span = maximum - minimum;
  let options = { ...preferences }, mode = kind, activeKind = 'tremor', announced = null;
  let width = 0, height = 0, rail = {}, frame = 0, last = 0, time = 0, count = 0;
  let alive = true, position = span ? clampPosition((input.value - minimum) / span) : 1, sweepElapsed = null;
  let speed = preferences.speed || 1, intensity = preferences.intensity || 1.4;
  let motion = preferences.motion || 'full', colors = {};
  const episode = createMaxEpisode(preferences.random);
  const controller = { visible: false, sync, setPosition, sweep, configure, dispose };
  const readout = preferences.readout || surface.querySelector('.berserk-value');
  controllers.add(controller); owners.set(host, controller); observer.observe(host);
  const amountAt = () => clampPosition(options.amountAt ? options.amountAt(position) : motionAmount(position));
  const minimal = () => reduced.matches || motion !== 'full';
  const mainTint = amount => blend(colors.accent, colors.ink, amount * .35);

  function readPalette() {
    const style = getComputedStyle(surface);
    const fallback = { accent: '#D5FF00', signal: '#7957FF', surface: '#0C100F', ink: '#EDEFE7', muted: '#ABB0A9', rail: '#6E746D' };
    for (const role of Object.keys(fallback)) {
      const value = style.getPropertyValue(`--max-${role}`).trim();
      colors[role] = /^#[0-9a-f]{6}$/i.test(value) ? value : fallback[role];
      canvas.dataset[role] = colors[role];
    }
  }
  function fit() {
    if (!alive) return;
    const bounds = surface.getBoundingClientRect(), range = input.getBoundingClientRect();
    width = Math.max(1, bounds.width); height = Math.max(1, bounds.height);
    const ratio = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    rail = { left: range.left - bounds.left + 9, right: range.right - bounds.left - 9,
      y: range.top - bounds.top + range.height / 2 };
    draw();
  }
  const resize = new ResizeObserver(fit); resize.observe(surface);
  function path(points, tint, alpha = 1, thickness = 1) {
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha)); ctx.strokeStyle = tint; ctx.lineWidth = thickness;
    ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  }
  function rect(x, y, w, h, tint, alpha = 1, solid = false) {
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha)); ctx.fillStyle = tint; ctx.strokeStyle = tint; ctx.lineWidth = 1.4;
    if (solid) ctx.fillRect(x, y, w, h); else ctx.strokeRect(x, y, w, h);
  }
  function track(dx, dy, tint, alpha, ghost = false) {
    const { left, right, y } = rail, x = left + (right - left) * position;
    path([[left + dx, y + dy], [x + dx, y + dy]], tint, alpha, ghost ? 1.2 : 2.5);
    rect(x - 8 + dx, y - 9 + dy, 16, 18, tint, alpha, !ghost);
    if (!ghost) rect(x - 3 + dx, y - 4 + dy, 6, 8, colors.surface, 1, true);
  }
  function tremor(amount) {
    const gain = amount * intensity;
    for (let i = 3; i > 0; i--) {
      const dx = noise(time * 17 - i * .6, i) * (5 + i * 3) * gain;
      const dy = noise(time * 19 - i * .6, i + 4) * (2 + i * 2) * gain;
      track(dx, dy, i % 2 ? colors.accent : colors.signal, amount * (.12 + i * .07), true);
    }
    track(noise(time * 19, 2) * 3.8 * gain, noise(time * 21, 1) * 2.8 * gain, mainTint(amount), 1);
    const x = rail.left + (rail.right - rail.left) * position;
    for (const side of [-1, 1]) {
      const length = (10 + noise(time * 9, side) * 3) * gain;
      path([[x + side * (14 + gain * 3), rail.y - 15], [x + side * (14 + gain * 3 + length), rail.y - 21]], colors.accent, amount * .7, 2);
      path([[x + side * (15 + gain * 2), rail.y + 15], [x + side * (15 + gain * 2 + length), rail.y + 21]], colors.signal, amount * .45);
    }
  }
  function afterimage(amount) {
    const gain = amount * intensity, x = rail.left + (rail.right - rail.left) * position;
    for (let i = 6; i >= 1; i--) {
      const dx = -i * 7.2 * gain + noise(time * 15 - i * .65, i) * 7 * gain;
      const dy = noise(time * 16 - i * .65, i + 5) * (3 + i * 1.5) * gain;
      rect(x - 8 + dx, rail.y - 9 + dy, 16, 18, i % 2 ? colors.accent : colors.signal, amount * (.32 - i * .035));
      path([[Math.max(rail.left, x - 92 * gain) + dx, rail.y + dy], [x - 11 + dx, rail.y + dy]], colors.accent, amount * (.28 - i * .025));
    }
    for (let i = 0; i < 8; i++) {
      const p = fract(time * .8 + i * .157), y = rail.y + (i - 3.5) * 6 * gain;
      const start = Math.max(rail.left, x - (35 + p * 110) * gain);
      path([[start, y], [Math.min(x - 15, start + (10 + p * 33) * gain), y]], i % 3 ? colors.accent : colors.signal, amount * (.16 + p * .22), i % 3 ? 1 : 2);
    }
    track(noise(time * 18, 4) * 6 * gain, noise(time * 18, 3) * 3.5 * gain, mainTint(amount), 1);
  }
  function rupture(amount) {
    const gain = amount * intensity;
    for (const i of [-1, 1]) track(i * 11 * gain + noise(time * 16, i) * 5 * gain,
      i * 8 * gain, i < 0 ? colors.accent : colors.signal, .3 * amount, true);
    for (let band = 0; band < 5; band++) {
      const dy = (band - 2) * 5;
      ctx.save(); ctx.beginPath(); ctx.rect(0, rail.y + dy - 2.5, width, 5); ctx.clip();
      track(noise(time * 19, band + 10) * (7 + Math.abs(band - 2) * 5) * gain,
        noise(time * 11, band) * gain, band % 2 ? colors.signal : mainTint(amount), 1);
      ctx.restore();
    }
    const x = rail.left + (rail.right - rail.left) * position;
    for (let i = 0; i < 6; i++) {
      const p = fract(time * .55 + i * .173), sign = i % 2 ? -1 : 1;
      const px = x - (18 + p * 110) * gain, y = rail.y + sign * (16 + i * 3) * gain;
      path([[px, y], [px + (10 + i * 3) * gain, y - sign * 6 * gain]], i % 2 ? colors.signal : colors.accent, amount * (.22 + .3 * (1 - p)), 1.5);
    }
  }
  function draw() {
    if (!width || !alive) return;
    ctx.clearRect(0, 0, width, height);
    const { left, right, y } = rail, amount = amountAt();
    path([[left, y], [right, y]], colors.rail, 1, 2);
    for (const p of options.ticks || [0, 1 / 3, highPosition, 1]) {
      const x = left + (right - left) * p;
      path([[x, y - 4], [x, y + 4]], colors.muted, .9);
    }
    if (!amount || minimal()) track(0, 0, colors.accent, 1);
    else {
      ctx.save(); ctx.beginPath(); ctx.rect(2, y - 48, width - 4, 96); ctx.clip();
      ({ tremor, afterimage, rupture }[activeKind] || tremor)(amount); ctx.restore();
    }
    const gain = minimal() ? 0 : amount * intensity, shake = noise(time * 18, 8) * gain;
    const offsets = activeKind === 'afterimage' ? [[-7, 3], [-14, -3], [-22, 2]] : activeKind === 'rupture' ? [[-9, -4], [11, 4], [-5, 5]] : [[-6, -2], [7, 2], [-2, 4]];
    if (readout) {
      readout.style.textShadow = gain ? offsets.map(([x, y], i) => `${(x * gain + shake * 2).toFixed(2)}px ${(y * gain).toFixed(2)}px 0 ${rgba(i % 2 ? colors.signal : colors.accent, (amount * (i === 2 ? .18 : .34)).toFixed(3))}`).join(',') : 'none';
      readout.style.transform = gain ? `translate(${shake.toFixed(2)}px,${(noise(time * 17, 9) * gain).toFixed(2)}px)` : 'none';
    }
    canvas.dataset.frame = String(++count); canvas.dataset.phase = time.toFixed(3);
    canvas.dataset.amount = amount.toFixed(5);
  }
  function updateUI() {
    const amount = amountAt(), label = options.labelAt ? options.labelAt(position) : positionLabel(position);
    const chosen = episode.update(amount, mode); activeKind = chosen || 'tremor';
    surface.dataset.variant = chosen || 'none';
    if (chosen !== announced) {
      announced = chosen;
      host.dispatchEvent(new CustomEvent('berserk-variant', { bubbles: true, detail: chosen }));
    }
    if (options.manageInput !== false) {
      input.value = (minimum + position * span).toFixed(3);
      input.setAttribute('aria-valuetext', `位置 ${(position * 100).toFixed(1)}%，${label.replaceAll('→', '到')}`);
    }
    if (readout && options.manageReadout !== false) { readout.textContent = label; readout.style.fontSize = `${12 + amount * 5}px`; }
    const output = surface.querySelector('.berserk-position'), status = surface.querySelector('.berserk-status');
    if (output) output.textContent = `位置 ${(position * 100).toFixed(1)}%`;
    if (status) status.textContent = amount === 0 ? '稳定 / 尚未蓄力' : amount > .9995 ? 'MAX / 持续暴走' : 'HIGH → MAX / 逐渐蓄力';
    surface.dataset.position = position.toFixed(5); surface.dataset.charge = amount.toFixed(5);
  }
  function stop() { if (frame) cancelAnimationFrame(frame); frame = 0; last = 0; }
  function isRunning() { return alive && !paused && !minimal() && !document.hidden && controller.visible && (amountAt() > 0 || sweepElapsed !== null); }
  function tick(now) {
    frame = 0;
    if (!isRunning()) return;
    if (last && now - last < 1000 / 40) { frame = requestAnimationFrame(tick); return; }
    const delta = last ? Math.min(.08, (now - last) / 1000) * speed : 0;
    last = now; time += delta;
    if (sweepElapsed !== null) {
      sweepElapsed += delta;
      const p = Math.min(1, sweepElapsed / 3.6);
      position = highPosition + (1 - highPosition) * p; updateUI();
      if (p >= 1) sweepElapsed = null;
      host.dispatchEvent(new CustomEvent('berserk-progress', { bubbles: true, detail: { position, complete: p >= 1 } }));
    }
    draw(); frame = requestAnimationFrame(tick);
  }
  function sync() {
    stop();
    surface.dataset.motionState = minimal() ? 'reduced' : paused ? 'paused' : document.hidden || !controller.visible ? 'suspended' : amountAt() > 0 || sweepElapsed !== null ? 'active' : 'idle';
    if (isRunning()) frame = requestAnimationFrame(tick);
    if (minimal()) draw();
  }
  function setPosition(value, notify = true) {
    position = clampPosition(value); sweepElapsed = null; updateUI(); draw();
    if (!frame || !isRunning()) sync();
    if (notify) host.dispatchEvent(new CustomEvent('berserk-position', { bubbles: true, detail: position }));
  }
  function sweep() {
    if (minimal()) { setPosition(1); return; }
    position = highPosition; sweepElapsed = 0; updateUI(); draw(); sync();
  }
  function onInput() { setPosition(span ? (Number(input.value) - minimum) / span : 1); }
  input.addEventListener('input', onInput);
  function configure(next) {
    options = { ...options, ...next };
    if ([.5, 1, 1.5].includes(Number(next.speed))) speed = Number(next.speed);
    if ([1, 1.4, 1.8].includes(Number(next.intensity))) intensity = Number(next.intensity);
    if (next.motion) motion = next.motion;
    if (next.kind) mode = next.kind;
    readPalette(); updateUI(); fit(); sync();
  }
  function dispose() {
    if (!alive) return;
    alive = false; stop(); resize.disconnect(); observer.unobserve(host); owners.delete(host); controllers.delete(controller);
    input.removeEventListener('input', onInput); canvas.remove(); surface.dataset.motionState = 'disposed';
    if (readout) { readout.style.textShadow = 'none'; readout.style.transform = 'none'; }
  }
  readPalette(); updateUI(); fit(); sync();
  return controller;
}

function pauseBerserk(value) { paused = !!value; for (const controller of controllers) controller.sync(); }
function configureBerserk(preferences) { for (const controller of controllers) controller.configure(preferences); }
function disposeBerserk() { for (const controller of [...controllers]) controller.dispose(); }
function syncControllers() { for (const controller of controllers) controller.sync(); }
function disposeBerserkRuntime() {
  disposeBerserk(); observer.disconnect();
  document.removeEventListener('visibilitychange', syncControllers); reduced.removeEventListener('change', syncControllers);
  window.removeEventListener('pagehide', disposeBerserkRuntime);
}
document.addEventListener('visibilitychange', syncControllers);
reduced.addEventListener('change', syncControllers);
window.addEventListener('pagehide', disposeBerserkRuntime);

return { attachBerserk, dispose: disposeBerserkRuntime };
}

// The native per-session directory owns the catalog and durable selection.
const MODEL_DICTIONARIES = {
  zh: { 'models.title':'模型与思考', 'models.model':'模型选择', 'models.effort':'思考强度', 'models.search':'搜索已配置模型',
    'models.default':'Default', 'models.choose':'选择模型', 'models.loading':'正在加载模型…', 'models.empty':'没有匹配的模型',
    'models.none':'当前模型未提供推理等级。', 'models.unavailable':'当前保存的等级已不可用，请选择一个支持的等级。',
    'models.partial':'部分提供方加载失败，已加载的模型仍可选择。', 'models.close':'关闭模型选择', 'models.retry':'重试',
    'models.saving':'正在保存选择…', 'models.next':'应用于下一条消息', 'models.snap':'拖动会吸附到最近一格 · ←→ 调整', 'models.inUse':'会话正由其他连接使用，请稍后重试。' },
  en: { 'models.title':'Model & reasoning', 'models.model':'Model', 'models.effort':'Reasoning effort', 'models.search':'Search configured models',
    'models.default':'Default', 'models.choose':'Select model', 'models.loading':'Loading models…', 'models.empty':'No matching models',
    'models.none':'This model provides no reasoning levels.', 'models.unavailable':'The saved level is unavailable. Choose a supported level.',
    'models.partial':'Some providers failed to load. Loaded models remain available.', 'models.close':'Close model selection', 'models.retry':'Retry',
    'models.saving':'Saving selection…', 'models.next':'Applies to the next message', 'models.snap':'Snaps to the nearest level · ←→ to adjust', 'models.inUse':'This session is in use by another connection. Try again later.' }
};

function modelControlSnapshot(state, defaultLabel = 'Default') {
  const current = state.current;
  const group = state.groups.find(item => item.id === current?.provider);
  const model = group?.models.find(item => item.id === current?.model);
  const reasoning = model?.reasoning;
  const effort = current?.reasoningEffort ?? reasoning?.defaultEffort;
  const levels = reasoning ? [
    ...(reasoning.defaultEffort === undefined ? [{ id: undefined, name: defaultLabel }] : []),
    ...reasoning.efforts
  ] : [];
  return { group, model, effort, levels, index: levels.findIndex(level => level.id === effort),
    modelLabel: model?.name ?? (current ? `${current.provider}/${current.model}` : ''),
    effortLabel: levels.find(level => level.id === effort)?.name ?? state.retainedEffort ?? effort,
    max: typeof effort === 'string' && effort.toLowerCase() === 'max' };
}

function effortSelection(current, level) {
  if (!current || !level) return;
  return { provider: current.provider, model: current.model,
    ...(level.id === undefined ? {} : { reasoningEffort: level.id }) };
}

function modelPopoverPlacement(anchor, panel, viewport, inset = 12) {
  const margin = 12, gap = 8;
  const width = Math.min(520, viewport.width - margin * 2);
  const above = Math.max(0, anchor.top - inset - gap);
  const below = Math.max(0, viewport.height - anchor.bottom - margin - gap);
  const useAbove = above >= Math.min(panel.height, 320) || above >= below;
  const maxHeight = Math.max(80, useAbove ? above : below);
  const height = Math.min(panel.height, maxHeight);
  return { width, maxHeight, left: Math.max(margin, Math.min(anchor.right - width, viewport.width - width - margin)),
    top: useAbove ? Math.max(inset, anchor.top - gap - height) : anchor.bottom + gap };
}

function ModelGlyph({ kind = 'model' }) {
  if (kind === 'effort') return h('span', { className: 'acid-reason-bars', 'aria-hidden': true }, ...[0,1,2].map(i => h('i', { key: i })));
  return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, 'aria-hidden': true },
    h('path', { d: kind === 'chevron' ? 'M4 6l4 4 4-4' : 'M8 1l6 3.5v7L8 15l-6-3.5v-7L8 1Zm0 7L2 4.5M8 8l6-3.5M8 8v7' }));
}

/* ───────── Reasoning effort as rampancy ─────────
   More effort = closer to rampancy: Off DORMANT · Low STABLE · High METASTABLE · Max RAMPANT.
   The panel is a dot LED number, a state word and a strip of poster modules (solid, hatch, code,
   label, white, dots) that light up with effort. One accent colour; black, white and grey carry the
   tension. Above Off the panel never settles: every 55 ms frame (held one to four frames, shorter at
   higher tiers) is a fresh break at the tier's strength, and every landing kicks a harder run. A break tears
   modules, the number, the word and whole rows sideways, inverts and scrambles labels, swaps
   segments, drags the temperature bar, runs a crush band and jumps the window. The conversation's
   "+" grid answers: crosses near the panel take the accent, a ring runs out on every landing, Max
   turns them into ✕ from the panel outward, and each break tears grid rows and drops glyphs.
   Everything lives only while the popover is open. Quiet keeps the lit grid and the landing ring
   and drops the breaks and the Max moment; off (or reduced motion) draws nothing that moves. */
const RC_STATES = { off: ['DORMANT', 0], none: ['DORMANT', 0], minimal: ['STABLE', .6], low: ['STABLE', 1], medium: ['STABLE+', 1.5], high: ['METASTABLE', 2], xhigh: ['METASTABLE+', 2.5], max: ['RAMPANT', 3] };
const rcState = level => RC_STATES[String(level?.id ?? '').toLowerCase()] ?? ['ONLINE', 1];
const rcClamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const RC_GLYPHS = 'ABCDEFGHJKLMNPRSTVWXZ';
const RC_SCRAMBLE = 'ABCDEFGHJKLMNPRSTVWXZ0123456789#/';
function rcRampancy(levels, v) {
  if (!levels?.length) return 0;
  const lo = Math.floor(rcClamp(v, 0, levels.length - 1)), hi = Math.min(levels.length - 1, lo + 1), k = v - lo;
  return rcState(levels[lo])[1] * (1 - k) + rcState(levels[hi])[1] * k;
}
// Four tiers drive every visual: 0 dormant, 1 stable, 2 metastable, 3 rampant.
function rcTier(level) { const r = rcState(level)[1]; return r >= 2.75 ? 3 : r >= 1.75 ? 2 : r >= .5 ? 1 : 0; }
const RC_HEX = ['0x0000 · IDLE', '0x2A1F · NOMINAL', '0x7C3E · OVERDRIVE', '0xFFFF · UNBOUND'];
// [width weight, height px, fill, tier that lights it, label]
const RC_MODULES = [[40, 56, 'solid', 1, '01'], [16, 56, 'hatch', 2, ''], [56, 40, 'label', 1, 'A7'], [24, 56, 'code', 3, ''], [8, 24, 'solid', 2, ''],
  [48, 56, 'white', 2, 'RMP'], [32, 48, 'dots', 3, ''], [72, 56, 'solid', 1, 'DSH'], [24, 32, 'label', 3, '7G'], [16, 56, 'hatch', 1, '']];
// How hard each tier breaks: modules hit, tear distance, and the odds of every other effect.
const RC_BREAK = [null,
  { k: [1, 1], dx: [2, 4], inv: .5, scr: .3, swap: 0, smear: 0, crush: 0, jump: 0, rows: [0, 1], rdx: [3, 6], el: .12, gly: .012, blk: .006, grows: [0, 1], gdx: [4, 10] },
  { k: [2, 3], dx: [4, 12], inv: .3, scr: .5, swap: .1, smear: .12, crush: .3, jump: .1, rows: [1, 2], rdx: [4, 14], el: .25, gly: .035, blk: .015, grows: [1, 3], gdx: [8, 28] },
  { k: [4, 7], dx: [6, 24], inv: .4, scr: .8, swap: .2, smear: .25, crush: .7, jump: .35, rows: [2, 4], rdx: [8, 32], el: .45, gly: .07, blk: .03, grows: [2, 5], gdx: [14, 56] }];
const RC_HOLD = [null, [1, 3], [0, 2], [0, 1]], RC_KICK = [3, 3, 6, 10];
const rcInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rcSign = () => Math.random() < .5 ? -1 : 1;
const rcShuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
function rcScramble(text, ratio) {
  return [...String(text)].map(ch => ch === ' ' || ch === '·' || Math.random() > ratio ? ch : RC_SCRAMBLE[Math.random() * RC_SCRAMBLE.length | 0]).join('');
}

function createReasonCore(surface, initial) {
  let levels = initial.levels, motion = initial.motion, shown = -1, tier = 0, disposed = false;
  let left = 0, hold = 0, breakTier = 1, ticker = 0, gridBreak = null, ringAt = -1e9, spreadAt = -1e9, frame = 0;
  const trigger = initial.trigger, popover = surface.closest('.acid-model-popover'), scope = popover ?? surface;
  const q = selector => surface.querySelector(selector);
  const led = q('.acid-core-led'), word = q('.acid-core-word'), crush = q('.acid-gl-crush'), temp = q('.acid-core-temp i'), segs = q('.acid-core-segs');
  const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const full = () => motion === 'full' && !reduced(), live = () => motion !== 'off' && !reduced();
  // Two getComputedStyle reads per grid frame force a whole-document recalc; the palette only moves
  // when the theme does, so read it once and invalidate on configure/start.
  let paletteCache = null;
  const palette = () => {
    if (!paletteCache) {
      const s = getComputedStyle(document.documentElement);
      paletteCache = { tone: getComputedStyle(surface).getPropertyValue('--acid-accent-display').trim() || '#C6F500',
        light: s.getPropertyValue('--acid-fx-light').trim() || '#ECECE8', grey: s.getPropertyValue('--acid-fx-grey').trim() || '#5A5E5E',
        day: document.documentElement.dataset.industrialMode === 'day' };
    }
    return paletteCache;
  };
  const tone = () => palette().tone;
  // Day mode (PAPER) prints the grid in ink: the theme says which colour stands for "light".
  const ink = () => palette();
  const timers = new Set(), later = (ms, fn) => { const id = setTimeout(() => { timers.delete(id); if (!disposed) fn(); }, ms); timers.add(id); };
  const animations = new Set(), play = (node, frames, options) => { if (!node?.animate) return null; const a = node.animate(frames, options); animations.add(a); a.finished.then(() => animations.delete(a), () => animations.delete(a)); return a; };

  // The number and the word are drawn three times so a break can cut them into slices.
  const copies = el => { if (!el) return []; el.textContent = ''; return [0, 1, 2].map(() => el.appendChild(document.createElement('b'))); };
  const ledCopies = copies(led), wordCopies = copies(word);
  let ledText = '', wordText = '';
  const write = (list, text) => { for (const b of list) b.textContent = text; };

  /* Window layer: the Max moment (flash, tears, hazard frame, stamp), outside the popover. */
  const fx = document.createElement('div'); fx.className = 'acid-rc-window'; fx.setAttribute('aria-hidden', 'true'); fx.dataset.acidMotionOwned = '';
  fx.innerHTML = '<i class="acid-rc-flash"></i><i class="acid-rc-tear"></i><i class="acid-rc-tear"></i><i class="acid-rc-tear"></i><i class="acid-rc-tear" data-accent></i><i class="acid-rc-frame"></i><b class="acid-rc-stamp">RAMPANT</b>';
  document.body.append(fx);
  const flash = fx.querySelector('.acid-rc-flash'), tears = [...fx.querySelectorAll('.acid-rc-tear')], frameEl = fx.querySelector('.acid-rc-frame'), stamp = fx.querySelector('.acid-rc-stamp');

  /* The conversation's "+" grid, redrawn in the same places (56 px cells, centres at 20 + 56n). */
  const root = document.documentElement.dataset.acidChrome === 'marathon' ? document.querySelector('[data-phase]:has([data-composer-card])') : null;
  const grid = document.createElement('canvas'); grid.className = 'acid-rc-grid'; grid.setAttribute('aria-hidden', 'true'); grid.dataset.acidMotionOwned = '';
  const gctx = grid.getContext('2d');
  function mountGrid() { if (!root || !live() || grid.isConnected) return; root.dataset.acidRcGrid = ''; root.prepend(grid); }
  function unmountGrid() { grid.remove(); if (root) delete root.dataset.acidRcGrid; }
  let GW = 0, GH = 0, rootRect = null;
  const rootBox = () => (rootRect ??= root.getBoundingClientRect());
  function size() {
    // The grid is a faint cross-hatch; 1x is visually indistinguishable and halves the fill cost on HiDPI.
    const dpr = 1;
    if (root) { const r = root.getBoundingClientRect(); GW = r.width; GH = r.height; grid.width = Math.max(1, GW * dpr); grid.height = Math.max(1, GH * dpr); gctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    if (segs) { const r = segs.getBoundingClientRect(), n = Math.max(1, levels.length); segs.style.setProperty('--acid-core-thumb', `${Math.max(16, r.width / n)}px`); }
    redraw();
  }
  const resize = new ResizeObserver(size); if (root) resize.observe(root); if (popover) resize.observe(popover); if (segs) resize.observe(segs);
  const onScroll = () => { rootRect = null; redraw(); };
  addEventListener('resize', size); addEventListener('scroll', onScroll, true);
  const panelCentre = () => { const r = popover?.getBoundingClientRect() ?? surface.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  function drawGrid(now) {
    if (!grid.isConnected || !GW) return false;
    gctx.clearRect(0, 0, GW, GH);
    const rb = rootBox(), [px, py] = panelCentre(), cx = px - rb.left - root.clientLeft, cy = py - rb.top - root.clientTop, c = tone(), fx = ink();
    const lit = [0, 360, 520, 820][tier], base = [.06, .09, .1, .16][tier] * (fx.day ? 2 : 1);
    const age = now - ringAt, ringR = age * .95, ring = live() && age < 950;
    const spread = tier === 3 ? (now - spreadAt) * 1.1 : -1, far = Math.hypot(GW, GH);
    gctx.lineWidth = 1; gctx.font = "12px 'Acid Cipher'";
    for (let j = 0, y = 20.5; y < GH + 56; j++, y += 56) {
      const dx = gridBreak?.rows.get(j) ?? 0;
      for (let i = 0, x = 20; x < GW + 56; i++, x += 56) {
        const d = Math.hypot(x - cx, y - cy), key = j * 4096 + i, X = x + dx;
        let col = fx.light, a = base;
        if (lit && d < lit) { col = c; a = .3 + .6 * Math.min(1, (1 - d / lit) * 1.6); }
        if (ring && Math.abs(d - ringR) < 34) { col = tier ? fx.light : fx.grey; a = Math.max(.15, 1 - age / 1100); }
        if (gridBreak?.glyphs.has(key)) { gctx.globalAlpha = Math.max(a, .7); gctx.fillStyle = tier === 3 ? c : fx.light; gctx.fillText(gridBreak.glyphs.get(key), X - 4, y + 4); continue; }
        if (gridBreak?.blocks.has(key)) { gctx.globalAlpha = .9; gctx.fillStyle = gridBreak.blocks.get(key) ? c : fx.light; gctx.fillRect(X - 4, y - 4.5, 8, 8); continue; }
        gctx.globalAlpha = a; gctx.strokeStyle = col; gctx.beginPath();
        if (d < spread) { gctx.moveTo(X - 4.5, y - 4.5); gctx.lineTo(X + 4.5, y + 4.5); gctx.moveTo(X + 4.5, y - 4.5); gctx.lineTo(X - 4.5, y + 4.5); }
        else { gctx.moveTo(X - 6, y); gctx.lineTo(X + 6, y); gctx.moveTo(X, y - 6); gctx.lineTo(X, y + 6); }
        gctx.stroke();
      }
    }
    gctx.globalAlpha = 1;
    return ring || (spread >= 0 && spread < far);
  }
  let lastPaint = 0;
  function paint(stamp) { frame = 0; if (disposed) return; const now = stamp ?? performance.now();
    if (now - lastPaint < 33) { frame = requestAnimationFrame(paint); return; }
    lastPaint = now; if (drawGrid(now)) frame = requestAnimationFrame(paint); }
  function redraw() { if (!disposed && !frame && grid.isConnected) frame = requestAnimationFrame(paint); }

  /* Breaks. Each frame starts from a clean panel and picks fresh damage. */
  const mods = () => [...surface.querySelectorAll('.acid-core-mod')];
  const texts = () => [...scope.querySelectorAll('[data-gl-text]'), ...(trigger?.isConnected ? trigger.querySelectorAll('[data-gl-text]') : [])];
  const VARS = ['--gx', '--mx', '--sx', '--c1', '--c2', '--d2', '--d3', '--ca', '--cb', '--lsx', '--jx', '--jy'];
  function clean() {
    for (const el of [...scope.querySelectorAll('[data-gl-hit],[data-gl-inv],[data-gl-scr],[data-gl-cut],[data-gl-smear],[data-gl-moved]'), trigger, led, word]) {
      if (!el) continue;
      for (const name of ['glHit', 'glInv', 'glScr', 'glCut', 'glSmear', 'glMoved']) delete el.dataset[name];
      el.removeAttribute('data-scr');
      for (const name of VARS) el.style.removeProperty(name);
    }
    for (const el of texts()) { el.removeAttribute('data-scr'); delete el.dataset.glInv; }
    popover?.style.removeProperty('--jx'); popover?.style.removeProperty('--jy');
    if (crush) crush.hidden = true;
    write(ledCopies, ledText); write(wordCopies, wordText);
    if (gridBreak) { gridBreak = null; redraw(); }
  }
  const mark = (el, name, vars = {}) => { el.dataset[name] = ''; for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v); };
  const slice = (el, P) => { const a = rcInt(15, 55), b = Math.min(90, a + rcInt(12, 30)), d = rcSign() * rcInt(P.dx[0], P.dx[1]);
    mark(el, 'glCut', { '--ca': `${a}%`, '--cb': `${b}%`, [Math.random() < .5 ? '--d2' : '--d3']: `${d}px` }); };
  function shatter(T) {
    clean();
    const P = RC_BREAK[T], R = Math.random, list = mods();
    for (const [i, el] of rcShuffle(list.map((el, i) => [i, el])).slice(0, rcInt(P.k[0], P.k[1]))) {
      const h = el.offsetHeight;
      if (h >= 16 && R() < .8) { const a = 4 * rcInt(1, Math.max(1, Math.floor(h / 4) - 3)), b = Math.min(h - 4, a + 4 * rcInt(1, 3)), d = rcSign() * rcInt(P.dx[0], P.dx[1]);
        mark(el, 'glCut', { '--c1': `${a}px`, '--c2': `${b}px`, '--d2': `${d}px`, '--d3': R() < .5 ? '0px' : `${Math.round(d / 2)}px` }); }
      if (R() < P.inv) mark(el, 'glInv');
      if (R() < P.swap) { const nb = list[i + 1] ?? list[i - 1]; if (nb) mark(el, 'glMoved', { '--mx': `${(list[i + 1] ? 1 : -1) * (nb.offsetWidth + 4)}px` }); }
      if (R() < P.smear) mark(el, 'glMoved', { '--sx': (1.4 + R() * .8).toFixed(2) });
      const label = el.querySelector('[data-gl-text]'); if (label && R() < P.scr) label.dataset.scr = rcScramble(label.textContent, 1);
    }
    for (const el of rcShuffle([...scope.querySelectorAll('[data-gl-row]')]).slice(0, rcInt(P.rows[0], P.rows[1]))) mark(el, 'glHit', { '--gx': `${rcSign() * rcInt(P.rdx[0], P.rdx[1])}px` });
    for (const el of texts()) {
      if (el.closest('.acid-core-mod')) continue;
      if (R() < P.el * P.scr * 1.4) el.dataset.scr = rcScramble(el.textContent, T === 3 ? .6 : .45);
      if (R() < P.el * P.inv * 1.2) el.dataset.glInv = '';
    }
    if (led && R() < P.el) slice(led, P);
    if (word && R() < P.el) slice(word, P);
    if (R() < P.el * P.scr * 1.4) write(ledCopies, rcScramble(ledText, .5));
    if (R() < P.el * P.scr * 1.4) write(wordCopies, rcScramble(wordText, T === 3 ? .6 : .45));
    if (led && R() < P.smear) mark(led, 'glSmear', { '--lsx': (1.2 + R() * .4).toFixed(2) });
    if (temp && R() < P.smear * 1.5) mark(temp, 'glSmear');
    const segList = segs ? [...segs.querySelectorAll('.acid-core-seg')] : [];
    if (segList.length > 1 && R() < P.swap) { const i = rcInt(0, segList.length - 2), step = segList[1].offsetLeft - segList[0].offsetLeft;
      mark(segList[i], 'glMoved', { '--mx': `${step}px` }); mark(segList[i + 1], 'glMoved', { '--mx': `${-step}px` }); }
    if (segs && R() < P.inv * .5) segs.querySelector('.acid-core-seg[data-on]')?.setAttribute('data-gl-inv', '');
    if (crush && R() < P.crush) { const h = surface.offsetHeight; crush.hidden = false; crush.style.top = `${4 * rcInt(0, Math.max(1, Math.floor(h / 4) - 3))}px`;
      crush.style.height = `${[4, 8, 12][rcInt(0, 2)]}px`; if (T === 3 && R() < .35) crush.dataset.accent = ''; else delete crush.dataset.accent; }
    if (popover && R() < P.jump) { popover.style.setProperty('--jx', `${rcSign() * 4 * rcInt(1, 2)}px`); popover.style.setProperty('--jy', R() < .5 ? '0px' : `${rcSign() * 4}px`); }
    if (grid.isConnected) {
      const cols = Math.ceil(GW / 56) + 1, rows = Math.ceil(GH / 56) + 1, gb = { rows: new Map(), glyphs: new Map(), blocks: new Map() };
      for (const j of rcShuffle([...Array(rows).keys()]).slice(0, rcInt(P.grows[0], P.grows[1]))) gb.rows.set(j, rcSign() * rcInt(P.gdx[0], P.gdx[1]));
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const r = R(); if (r < P.gly) gb.glyphs.set(j * 4096 + i, RC_GLYPHS[R() * 21 | 0]); else if (r < P.gly + P.blk) gb.blocks.set(j * 4096 + i, R() < .5); }
      gridBreak = gb; redraw();
    }
  }
  function tick() {
    if (disposed) return;
    if (left > 0) { left--; shatter(breakTier); return; }
    if (!full() || !tier) { clearInterval(ticker); ticker = 0; clean(); return; }
    if (hold > 0) { hold--; return; }
    shatter(tier); hold = rcInt(...RC_HOLD[tier]);
  }
  function burst(T, frames) { if (!full() || frames <= 0) return; left = frames; hold = 0; breakTier = Math.max(1, T); if (!ticker) { tick(); ticker = setInterval(tick, 55); } }
  function schedule() { if (!full() || !tier || ticker) return; tick(); ticker = setInterval(tick, 55); }

  /* Readouts. */
  function flip(text) {
    ledText = text;
    if (!live()) { write(ledCopies, text); return; }
    [0, 1, 2].forEach(k => later(k * 45, () => write(ledCopies, [...text].map(() => '0123456789'[Math.random() * 10 | 0]).join(''))));
    later(140, () => write(ledCopies, ledText));
  }
  function decode(text) {
    wordText = text;
    if (!live()) { write(wordCopies, text); return; }
    for (let f = 1; f <= 9; f++) later(f * 40, () => { const k = Math.floor(f / 9 * text.length); write(wordCopies, f === 9 ? wordText : [...text].map((c, n) => n < k ? c : RC_GLYPHS[Math.random() * 21 | 0]).join('')); });
  }
  function rampant(on) {
    for (const el of [popover, surface]) if (el) { if (on) el.dataset.acidRampant = ''; else delete el.dataset.acidRampant; }
  }
  // Entering Max: the window flashes twice, black bands tear across, the hazard frame and the stamp.
  function detonate() {
    if (!full()) return;
    play(flash, [{ opacity: 0 }, { opacity: .9, offset: .04 }, { opacity: 0, offset: .09 }, { opacity: .55, offset: .13 }, { opacity: 0, offset: .18 }, { opacity: 0 }], { duration: 1100 });
    tears.forEach((el, i) => play(el, [{ transform: 'translateX(-105%)' }, { transform: 'translateX(105%)' }], { duration: 320, delay: [60, 140, 100, 200][i], easing: 'steps(6,end)', fill: 'both' }));
    play(frameEl, [{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .7 }, { opacity: 0, offset: .74 }, { opacity: 1, offset: .78 }, { opacity: 0 }], { duration: 1100, easing: 'steps(1,end)' });
    play(stamp, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(1.9)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(.94)', offset: .1 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .16 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .72 }, { opacity: 0, offset: .76 }, { opacity: 1, offset: .79 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1)' }], { duration: 1100, easing: 'steps(12,end)' });
    if (popover) play(popover, [{ transform: 'none' }, { transform: 'translate(-6px,2px)' }, { transform: 'translate(7px,-3px)' }, { transform: 'translate(-4px,0)' }, { transform: 'translate(5px,3px)' }, { transform: 'none' }], { duration: 450, easing: 'steps(5,end)', composite: 'add' });
  }
  function land(index, { quiet = false } = {}) {
    if (disposed || !levels[index] || index === shown) return;
    const was = tier; shown = index; const level = levels[index], [state] = rcState(level), id = String(level.id ?? '').toLowerCase();
    tier = rcTier(level); surface.dataset.level = id || 'default';
    if (quiet) { ledText = String(index + 1).padStart(2, '0'); wordText = state; write(ledCopies, ledText); write(wordCopies, wordText); }
    else { flip(String(index + 1).padStart(2, '0')); decode(state); }
    rampant(tier === 3);
    if (tier === 3 && (quiet || was === 3)) spreadAt = Math.min(spreadAt, -1e9);
    if (!quiet) { ringAt = performance.now(); if (tier === 3 && was !== 3) { spreadAt = ringAt; detonate(); } burst(tier, RC_KICK[tier]); }
    schedule(); redraw();
  }
  function setValue() {}
  function start() { if (live()) { mountGrid(); size(); } else { unmountGrid(); clean(); } schedule(); }
  function configure(next) {
    const motionChanged = next.motion !== motion; levels = next.levels ?? levels; motion = next.motion ?? motion;
    if (motionChanged) { clearInterval(ticker); ticker = 0; left = 0; clean(); start(); }
  }
  function dispose() {
    disposed = true; cancelAnimationFrame(frame); clearInterval(ticker);
    for (const id of timers) clearTimeout(id); for (const a of animations) a.cancel();
    resize.disconnect(); removeEventListener('resize', size); removeEventListener('scroll', onScroll, true);
    clean(); unmountGrid(); fx.remove(); rampant(false);
  }
  start();
  return { setValue, land, configure, dispose };
}

function ReasonCore({ motion, levels, value, landed, coreRef, triggerRef }) {
  const owner = React.useRef(null);
  const signature = JSON.stringify(levels?.map(level => [level.id, level.name]) ?? []);
  React.useLayoutEffect(() => {
    const surface = owner.current?.parentElement; if (!surface) return;
    const core = createReasonCore(surface, { levels, motion, value, trigger: triggerRef?.current });
    coreRef.current = core; core.land(Math.max(0, landed), { quiet: true });
    return () => { core.dispose(); if (coreRef.current === core) coreRef.current = null; };
  }, [signature]);
  React.useLayoutEffect(() => { coreRef.current?.configure({ levels, motion }); }, [motion, signature]);
  return h('span', { ref: owner, className: 'acid-rc-owner', 'aria-hidden': true });
}

// Scrambled text is drawn over the real label (data-scr), so React keeps owning the text node.
const glText = (text, props = {}) => h('span', { ...props, 'data-gl-text': '' }, h('span', { className: 'acid-gl-t' }, text));

function CoreBlock({ levels, shownIndex, nearest, landed, motion, coreRef, triggerRef, rangeRef, rangeProps, label }) {
  const level = levels[nearest], tier = rcTier(level), n = levels.length;
  return h('div', { className: 'acid-core', 'data-tier': String(tier), style: { '--acid-core-n': n, '--acid-core-step': `${n > 1 ? 30 / (n - 1) : 0}px` } },
    h(ReasonCore, { motion, levels, value: shownIndex, landed, coreRef, triggerRef }),
    h('i', { className: 'acid-core-stripe', 'aria-hidden': true }),
    h('div', { className: 'acid-core-hud', 'data-gl-row': '', 'aria-hidden': true },
      h('span', { className: 'acid-core-led' }),
      h('div', { className: 'acid-core-state' },
        glText('CORE STATE', { className: 'acid-core-caption' }),
        h('span', { className: 'acid-core-word' }),
        h('span', { className: 'acid-core-temp' }, glText('TEMP', { className: 'acid-core-caption' }),
          h('i', null, h('em', { style: { width: `${rcRampancy(levels, shownIndex) / 3 * 100}%` } }))))),
    h('div', { className: 'acid-core-strip', 'data-gl-row': '', 'aria-hidden': true },
      ...RC_MODULES.map(([w, ht, type, on, text], i) => h('span', { key: i, className: 'acid-core-mod', 'data-type': type, 'data-on': tier >= on ? '' : undefined,
        style: { '--w': w, '--h': `${ht}px` } }, h('i'), h('i'), h('i'), text ? glText(text, { className: 'acid-core-mod-label' }) : null))),
    h('div', { className: 'acid-core-hex', 'data-gl-row': '', 'aria-hidden': true }, glText('CORE/LOAD'), glText(RC_HEX[tier])),
    h('div', { className: 'acid-core-segs', 'data-gl-row': '' },
      ...levels.map((item, i) => h('span', { key: item.id ?? 'default', className: 'acid-core-seg', 'aria-hidden': true, style: { '--i': i },
        'data-on': i === nearest ? '' : undefined, 'data-under': i < nearest ? '' : undefined },
        glText(item.name, { className: 'acid-core-seg-name' }), glText(rcState(item)[0], { className: 'acid-core-seg-state' }))),
      h('input', { ref: rangeRef, ...rangeProps })),
    h('output', { className: 'acid-core-sr', htmlFor: rangeProps.id, 'aria-live': 'polite' }, label),
    h('i', { className: 'acid-gl-crush', 'aria-hidden': true, hidden: true }));
}

// Directory-less fallback: keeps the custom control mounted (disabled) instead of throwing and
// letting the host swap in its native selector.
const EMPTY_MODEL_SNAPSHOT = Object.freeze({ current: undefined, groups: Object.freeze([]), pending: null, retainedEffort: undefined });
const EMPTY_MODEL_STORE = Object.freeze({
  subscribe: () => () => {},
  getSnapshot: () => EMPTY_MODEL_SNAPSHOT
});
function IndustrialModelControls({ locked, available, directory, load, select, t, renderSlot, useAppearance }) {
  const store = directory ?? EMPTY_MODEL_STORE;
  const state = React.useSyncExternalStore(fn => store.subscribe(fn), () => store.getSnapshot());
  const appearance = useAppearance(), motion = appearance.effectiveMotion;
  const accent = (appearance.effectivePalettes ?? appearance.palettes)[appearance.mode].accent;
  const snapshot = modelControlSnapshot(state, t('models.default'));
  const busy = state.pending !== null, disabled = locked || !available || busy;
  const [open, setOpen] = React.useState(false), [query, setQuery] = React.useState('');
  const [position, setPosition] = React.useState(null), [error, setError] = React.useState('');
  const [draft, setDraft] = React.useState(null);
  const coreRef = React.useRef(null);
  const anchor = React.useRef(null), panel = React.useRef(null), search = React.useRef(null), range = React.useRef(null), readout = React.useRef(null);
  const trigger = React.useRef(null), modelButton = React.useRef(null), effortButton = React.useRef(null);
  const dragging = React.useRef(false), pending = React.useRef(false), mounted = React.useRef(true);
  const intent = React.useRef('model'), id = React.useId();
  const visual = effortVisual(snapshot.levels, draft ?? Math.max(0, snapshot.index));
  const shownIndex = visual.index, shownLevel = snapshot.levels[visual.nearest];
  const max = visual.amount > .9995;
  const label = snapshot.index < 0 && draft === null ? snapshot.effortLabel : visual.label;
  const expectedSelection = React.useRef(null), previousSelection = React.useRef(selectionIdentity(state.current));
  const levelsSignature = JSON.stringify(snapshot.levels.map(level => [level.id, level.name]));
  const previousLevels = React.useRef(levelsSignature);
  React.useEffect(() => {
    const identity = selectionIdentity(state.current);
    if (identity !== previousSelection.current || levelsSignature !== previousLevels.current) {
      if (identity !== expectedSelection.current || levelsSignature !== previousLevels.current) setDraft(null);
      previousSelection.current = identity; previousLevels.current = levelsSignature;
      if (identity === expectedSelection.current) expectedSelection.current = null;
    }
  }, [state.current?.provider, state.current?.model, state.current?.reasoningEffort, levelsSignature]);
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  React.useEffect(() => { setDraft(null); setOpen(false); setQuery(''); setError(''); }, [directory]);
  React.useEffect(() => { if (disabled) { setOpen(false); dragging.current = false; } }, [locked, available]);
  function close(restore = false) {
    const finish=()=>{if(!mounted.current)return;setOpen(false);setDraft(null);setQuery('');dragging.current=false;if(restore)trigger.current?.focus({preventScroll:true});};
    if(panel.current&&activeAcceptedMotion)activeAcceptedMotion.closeSurface(panel.current,finish,'menu');else finish();
  }
  React.useEffect(() => {
    if (!open) return;
    const outside = event => { if (!anchor.current?.contains(event.target) && !panel.current?.contains(event.target)) close(); };
    document.addEventListener('pointerdown', outside); document.addEventListener('focusin', outside);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('focusin', outside); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!open || !panel.current || !anchor.current) return;
    function place() {
      const inset = Math.max(12, (document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? 0) + 8);
      const placement = modelPopoverPlacement(anchor.current.getBoundingClientRect(), { height: panel.current.scrollHeight }, { width: innerWidth, height: innerHeight }, inset);
      const list = panel.current.querySelector('.acid-model-list');
      const rest = panel.current.scrollHeight - (list?.offsetHeight ?? 0);
      setPosition({ ...placement, '--acid-model-list-height': `${Math.max(58, Math.min(176, placement.maxHeight - rest - 2))}px` });
    }
    place(); const observer = new ResizeObserver(place); observer.observe(panel.current); observer.observe(anchor.current);
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    const focus = requestAnimationFrame(() => (intent.current === 'effort' ? range.current : search.current)?.focus());
    return () => { observer.disconnect(); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); cancelAnimationFrame(focus); };
  }, [open]);
  React.useLayoutEffect(() => {
    if (!open || !position || intent.current !== 'effort') return;
    const frame = requestAnimationFrame(() => range.current?.closest('.acid-core')?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [open, position?.maxHeight]);
  function toggle(which, element) {
    trigger.current = element; intent.current = which;
    if(panel.current?.dataset.acidClosing){activeAcceptedMotion?.reopenSurface(panel.current);return;}
    if (open && element === document.activeElement && panel.current) { close(); return; }
    if (disabled) return;
    setPosition(null); setOpen(true); setError(''); load();
  }
  async function submit(selection, closeModel = false, keepPosition = false) {
    if (!selection || disabled || pending.current) return;
    pending.current = true; setError('');
    expectedSelection.current = selectionIdentity(selection);
    let accepted = false;
    try {
      const result = await select(selection);
      if (!mounted.current) return;
      if (result && !result.ok) setError(result.error.code === 'session/writer-held' ? t('models.inUse') : result.error.code + ': ' + result.error.message);
      else { accepted = true; if (closeModel) close(true); }
    } catch (failure) { if (mounted.current) setError(String(failure.message ?? failure)); }
    finally {
      pending.current = false;
      if (!accepted) expectedSelection.current = null;
      if (mounted.current && (!accepted || !keepPosition)) setDraft(null);
    }
  }
  function commitEffort(value) {
    const visual = effortVisual(snapshot.levels, value), level = snapshot.levels[visual.nearest];
    if (pending.current) return;
    if (!level || disabled) { setDraft(null); return; }
    // Releasing snaps to the nearest level (#28); the core plays the landing on its own.
    setDraft(visual.nearest);
    coreRef.current?.land(visual.nearest);
    if (visual.nearest === snapshot.index) return;
    submit(effortSelection(state.current, level), false, true);
  }
  const modelLabel = snapshot.modelLabel || t(state.status === 'loading' ? 'models.loading' : 'models.choose');
  const modelRows = state.groups.flatMap(group => group.models.map(model => ({ group, model })))
    .filter(({ group, model }) => `${group.name} ${model.name} ${model.id}`.toLowerCase().includes(query.trim().toLowerCase()));
  function onKey(event) {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(true); }
    else if (event.key === 'ArrowDown' && event.target === search.current) { event.preventDefault(); panel.current.querySelector('[role=option]')?.focus(); }
    else if (event.target.getAttribute('role') === 'option' && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault(); const options = [...panel.current.querySelectorAll('[role=option]')], at = options.indexOf(event.target);
      options[event.key === 'Home' ? 0 : event.key === 'End' ? options.length-1 : (at + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length]?.focus();
    } else if (event.key === 'Tab') {
      const controls = [...panel.current.querySelectorAll('button:not(:disabled),input:not(:disabled)')];
      if (event.shiftKey && event.target === controls[0] || !event.shiftKey && event.target === controls.at(-1)) { event.preventDefault(); close(true); }
    }
  }
  // Plugins such as agent-team register rows into this slot. The host only hands a component its
  // renderSlot when the registration declares that child slot, so the popover forwards the row
  // itself — otherwise those plugins register successfully and never appear.
  const optionsRow = () => typeof renderSlot !== 'function' ? null
    : h('div', { className:'acid-model-team' }, renderSlot('conversation.input.model.options',
      { locked:disabled, dismiss:()=>close(true), reportFailure:message=>setError(String(message)) }));
  // The effort chip opens the core on its own (#28); the model chip keeps the catalogue with the core under it.
  const effortOnly = intent.current === 'effort';
  const rangeProps = { id:`${id}-range`, type:'range', min:0, max:Math.max(0,snapshot.levels.length-1), step:1,
    value:Math.max(0,shownIndex), disabled:disabled || snapshot.levels.length < 2,
    'aria-label':t('models.effort'), 'aria-valuetext':label ?? '',
    onPointerDown:event=>{dragging.current=true;event.currentTarget.setPointerCapture(event.pointerId);},
    onChange:event=>{const value=Number(event.target.value);setDraft(value);if(!dragging.current)commitEffort(value);},
    onPointerUp:event=>{dragging.current=false;commitEffort(event.currentTarget.value);},
    onKeyUp:event=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key))commitEffort(event.currentTarget.value);},
    onPointerCancel:()=>{dragging.current=false;setDraft(null);},
    onBlur:event=>{if(dragging.current){dragging.current=false;commitEffort(event.currentTarget.value);}} };
  const core = snapshot.levels.length
    ? CoreBlock({ levels:snapshot.levels, shownIndex:Math.max(0,shownIndex), nearest:visual.nearest, landed:snapshot.index, motion, coreRef, triggerRef:effortButton, rangeRef:range, rangeProps, label:label ?? t('models.none') })
    : h('p', { className:'acid-model-notice' }, t('models.none'));
  const modal = open ? h('section', { ref: panel, id, role: 'dialog', 'aria-label': effortOnly ? t('models.effort') : t('models.title'), 'aria-modal': false,
    className: 'acid-model-popover', 'data-panel': effortOnly ? 'core' : 'loadout', onKeyDown: onKey,
    style: position ? { ...position, visibility: 'visible' } : { visibility: 'hidden', top: 0, left: 0 } },
    h('header', { className: 'acid-model-popover-head', 'data-gl-row': '' }, glText(effortOnly ? 'CORE · 02' : 'MODEL / REASONING', { className:'acid-model-eyebrow' }), h('h2', null, effortOnly ? t('models.effort') : t('models.title')),
      h('button', { type:'button', className:'acid-model-close', onClick:()=>close(true), 'aria-label': t('models.close') }, '×')),
    effortOnly ? null : h('label', { className: 'acid-model-section', htmlFor: `${id}-search` }, h('span', null, '01'), t('models.model')),
    effortOnly ? null : h('input', { ref: search, id: `${id}-search`, type: 'search', className: 'acid-model-search', value: query,
      placeholder: t('models.search'), autoComplete: 'off', onChange: event => setQuery(event.target.value) }),
    effortOnly ? null : h('div', { role: 'listbox', 'aria-label': t('models.model'), className: 'acid-model-list' },
      ...modelRows.map(({group,model}) => {
        const selected = group.id === state.current?.provider && model.id === state.current?.model;
        return h('button', { key: JSON.stringify([group.id,model.id]), type: 'button', role: 'option', 'aria-selected': selected,
          disabled: busy || locked, className: 'acid-model-option', onClick: () => selected ? close(true) : submit({ provider: group.id, model: model.id,
            ...(model.reasoning?.defaultEffort === undefined ? {} : { reasoningEffort: model.reasoning.defaultEffort }) }, true) },
          h('span', {className:'acid-model-option-copy'}, h('strong', null, model.name), h('small', null, group.name ?? group.id)), selected ? h('span', {className:'acid-model-check','aria-hidden':true}, '✓') : null);
      }), modelRows.length === 0 ? h('p', null, t(state.status === 'loading' ? 'models.loading' : 'models.empty')) : null),
    !effortOnly && state.failures.length ? h('p', { className:'acid-model-notice', role:'status' }, t('models.partial')) : null,
    effortOnly ? null : h('div', { className: 'acid-model-section' }, h('span', null, '02'), t('models.effort'), h('span', { className:'acid-max-value', 'aria-hidden':true }, label ?? t('models.none'))),
    core,
    snapshot.levels.length > 1 ? h('p', { className:'acid-core-hint', 'data-gl-row':'' }, t('models.snap')) : null,
    snapshot.index < 0 && snapshot.levels.length ? h('p',{className:'acid-model-notice'},t('models.unavailable')) : null,
    (error || state.error) ? h('div', { className:'acid-model-error', role:'alert' }, error || state.error,
      h('button',{type:'button',disabled:busy,onClick:()=>{setError('');load();}},t('models.retry'))) : null,
    optionsRow(),
    h('footer', { className:'acid-model-note', role:'status', 'data-gl-row':'' }, glText('DSH CORE', { className:'acid-model-note-code', 'aria-hidden':true }), h('span', null, busy ? t('models.saving') : t('models.next')))) : null;
  return h('div', { ref: anchor, className:'acid-model-controls', 'data-model-provider':state.current?.provider,
    'data-model-id':state.current?.model, 'data-model-effort':snapshot.effort, 'data-model-status':state.status, 'data-energy-motion':motion },
    h('button', { ref:modelButton, type:'button', className:'acid-model-trigger', disabled,
      'aria-label':`${t('models.model')}：${modelLabel}`, title:modelLabel, 'aria-expanded':open, 'aria-controls':open?id:undefined,
      onClick:event=>toggle('model',event.currentTarget) }, h(ModelGlyph), h('span',{className:'acid-model-name'},modelLabel), h(ModelGlyph,{kind:'chevron'})),
    snapshot.effortLabel !== undefined ? h('button', { ref:effortButton, type:'button', className:'acid-effort-trigger', disabled,
      'data-max':snapshot.max?'':undefined, 'data-rc':snapshot.index>=0?String(Math.round(rcState(snapshot.levels[snapshot.index])[1])):undefined, 'aria-label':`${t('models.effort')}：${snapshot.effortLabel}`, 'aria-expanded':open, 'aria-controls':open?id:undefined,
      onClick:event=>toggle('effort',event.currentTarget) }, null,
      h(ModelGlyph,{kind:'effort'}),glText(snapshot.effortLabel),h(ModelGlyph,{kind:'chevron'})) : null,
    modal ? createPortal(modal, document.body) : null);
}

function installModelControls(ctx, useAppearance) {
  if (typeof ctx.inject !== 'function') return;
  ctx.inject(['modelDirectories','sessions','remote','remote.session'], scope => {
    scope.slots.inject('conversation.input.model', () => scope.slots.register({
      name:'conversation.input.model', id:'industrial.model-controls', locale:'industrial.acid', priority:-100,
      // Declaring the child slot is what makes the host hand renderSlot to this component; without
      // it, plugins bound to conversation.input.model.options never render.
      children:{'conversation.input.model.options':{kind:'list',scope:'session'}},
      inject:sessionId => {
        // A fresh reload can render this slot before the directory registry knows the session.
        // Resolve defensively and hand the component a store it can subscribe to regardless.
        let directory;
        try { directory = scope.modelDirectories.directoryFor(sessionId); } catch { directory = undefined; }
        const available = !!directory && scope.sessions.subagentAddress(sessionId) === undefined;
        return { available, directory:directory?.store, useAppearance,
          load:()=>{ if(available) directory.load().catch(()=>{}); },
          select:selection => available ? directory.select(selection) : Promise.resolve(undefined) };
      }
    }, IndustrialModelControls));
  });
}

    const PREF = `${ID}:canvas`;
    const PALETTE_PREF = `${ID}:palettes`;
    const MOTION_PREF = `${ID}:motion`;
    const SIDEBAR_PREF = `${ID}:sidebar-style`;
    const WORKSPACE_ACCENT_PREF = `${ID}:workspace-accent`;
    const COLOR_SET_PREF = `${ID}:workspace-color-set`;
    const normalizeWorkspaceAccent = value => value === 'off' ? 'off' : 'on';
    const normalizeSidebar = value => value === 'classic' ? 'classic' : 'next';
    const NS = 'industrial.acid';
    const DEFAULT_PALETTES = {
  day: { accent: '#D5FF00', signal: '#5234EC', surface: '#F0F1E8', text: '#111511' },
  night: { accent: '#D5FF00', signal: '#7957FF', surface: '#0C100F', text: '#EDEFE7' }
};
const PALETTE_PRESETS = {
  acid: DEFAULT_PALETTES,
  orange: {
    day: { accent: '#FF953D', signal: '#075BC7', surface: '#F4F0E7', text: '#211A14' },
    night: { accent: '#FF953D', signal: '#326CFF', surface: '#191613', text: '#F1EBE1' }
  },
  polar: {
    day: { accent: '#72E8ED', signal: '#6734DB', surface: '#EDF3F2', text: '#142024' },
    night: { accent: '#72E8ED', signal: '#8058EB', surface: '#10191F', text: '#E7EFF2' }
  }
};
function normalizeHex(value, fallback) {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toUpperCase() : fallback;
}
function ColorField({ field, value, t, onColor, prefix='acid' }) {
  const [draft, setDraft] = React.useState(value);
  React.useEffect(() => setDraft(value), [value]);
  const valid = /^#[0-9a-f]{6}$/i.test(draft);
  const commit = () => { if (valid) onColor(draft.toUpperCase()); else setDraft(value); };
  return h('div', { className: 'acid-color-field' },
    h('label', { htmlFor: `${prefix}-color-${field}` }, t(field)),
    h('div', { className: 'acid-color-inputs' },
      h('input', { type: 'color', id: `${prefix}-color-${field}`, value, onInput: event => onColor(event.target.value) }),
      h('input', { type: 'text', id: `${prefix}-hex-${field}`, 'aria-label': `${t(field)} ${t('hex')}`, value: draft, maxLength: 7, spellCheck: false, autoComplete: 'off', 'aria-invalid': !valid, onChange: event => {
        setDraft(event.target.value);
        if (/^#[0-9a-f]{6}$/i.test(event.target.value)) onColor(event.target.value.toUpperCase());
      }, onBlur: commit, onKeyDown: event => { if (event.key === 'Enter') { commit(); event.currentTarget.blur(); } else if (event.key === 'Escape') setDraft(value); } })));
}
function normalizePalettes(value) {
  return Object.fromEntries(['day', 'night'].map(mode => [mode, Object.fromEntries(
    Object.entries(DEFAULT_PALETTES[mode]).map(([key, fallback]) => [key, normalizeHex(value?.[mode]?.[key], fallback)])
  )]));
}
// The active (or hovered) workspace's identity colour takes over the acid accent in both modes.
// Only the accent moves: signal, reading canvas and text stay the user's, and makeScheme keeps
// every derived foreground readable for whatever colour arrives here.
function accentPalettes(palettes, accent) {
  const hex = normalizeHex(accent, null);
  if (!hex) return palettes;
  return Object.fromEntries(['day', 'night'].map(mode => [mode, { ...palettes[mode], accent: hex }]));
}
function normalizeCanvas(value) { return ['paper', 'night', 'adaptive'].includes(value) ? value : 'paper'; }
function resolveMode(canvas, nativeScheme = 'light') {
  return canvas === 'night' || (canvas === 'adaptive' && nativeScheme === 'dark') ? 'night' : 'day';
}
function rgb(hex) { return [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16)); }
function mix(left, right, amount) {
  const a = rgb(left), b = rgb(right);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, '0')).join('').toUpperCase();
}
function luminance(hex) {
  const c = rgb(hex).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
}
function contrast(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function foreground(background) {
  const choices = ['#121711', '#F7F7F0'];
  choices.sort((a, b) => contrast(b, background) - contrast(a, background));
  if (contrast(choices[0], background) >= 4.5) return choices[0];
  return contrast('#000000', background) >= contrast('#FFFFFF', background) ? '#000000' : '#FFFFFF';
}
function safeSurface(base, target, amount) {
  const ink = contrast('#000000', base) >= contrast('#FFFFFF', base) ? '#000000' : '#FFFFFF';
  const minimum = Math.min(4.6, contrast(ink, base));
  // Midtone user colors can have little spare contrast. Limit the surface tint
  // so one readable foreground remains available across cards and hover states.
  for (let step = 100; step >= 0; step--) {
    const candidate = mix(base, target, amount * step / 100);
    if (contrast(ink, candidate) >= minimum) return candidate;
  }
  return base;
}
function readable(color, backgrounds, minimum = 4.6) {
  const score = value => Math.min(...backgrounds.map(bg => contrast(value, bg)));
  if (score(color) >= minimum) return color;
  const target = score('#000000') >= score('#FFFFFF') ? '#000000' : '#FFFFFF';
  // Choose the closest safe tone of the requested color, retaining its hue.
  for (let step = 1; step <= 100; step++) {
    const candidate = mix(color, target, step / 100);
    if (score(candidate) >= minimum) return candidate;
  }
  return target;
}
function makeScheme(mode, palette) {
  const night = mode === 'night', base = palette.surface;
  const panel = safeSurface(base, '#FFFFFF', night ? .045 : .5);
  const tone = foreground(base);
  const chip = safeSurface(base, tone, night ? .105 : .075);
  const hover = safeSurface(base, tone, .10), solidHover = safeSurface(base, tone, .14);
  const surfaces = [base, panel, chip, hover, solidHover];
  const text = readable(palette.text, surfaces);
  const secondary = readable(mix(text, base, .24), surfaces);
  const tertiary = readable(mix(text, base, .36), surfaces);
  const signalForeground = foreground(palette.signal), accentForeground = foreground(palette.accent);
  const link = readable(palette.signal, surfaces);
  const sidebar = night ? safeSurface(base, '#FFFFFF', .025) : palette.accent;
  const sidebarHover = safeSurface(sidebar, foreground(sidebar), .08);
  const sidebarText = readable(night ? text : accentForeground, [sidebar, sidebarHover]);
  const sidebarSecondary = readable(mix(sidebarText, sidebar, .2), [sidebar, sidebarHover]);
  const sidebarTertiary = readable(mix(sidebarText, sidebar, .32), [sidebar, sidebarHover]);
  const sidebarActive = night ? mix(sidebar, palette.signal, .24) : palette.signal;
  const sidebarActiveText = night ? readable(palette.accent, [sidebarActive]) : signalForeground;
  const masthead = night ? mix(base, '#000000', .2) : palette.accent;
  const mastheadText = night ? readable(palette.accent, [masthead]) : accentForeground;
  const context = night ? mix(base, palette.signal, .14) : palette.signal;
  const contextText = night ? readable(text, [context]) : signalForeground;
  const border = mix(text, base, night ? .5 : .65);
  const tokens = {
    '--dsw-alias-bg-base': base,
    '--dsw-alias-bg-layer-1': panel, '--dsw-alias-bg-layer-2': base, '--dsw-alias-bg-layer-3': chip,
    '--dsw-alias-bg-overlay': panel, '--dsw-alias-bg-module-platform': chip,
    // Native user-message bubbles must use the same palette as their text, even when DSH stays in dark mode.
    '--dsw-specific-bubble': chip, '--dsw-specific-bubble-highlight': solidHover,
    '--dsw-specific-input-major': panel, '--dsw-specific-menu': panel, '--dsw-menu-surface-fill': panel,
    '--dsw-alias-menu-group-header-fill': panel, '--dsw-specific-selector': chip,
    '--dsw-alias-markdown-inline-code': chip, '--dsw-alias-link': link,
    '--dsw-alias-label-primary': text, '--dsw-alias-label-primary-dimmed': text,
    '--dsw-alias-label-primary-foreground': signalForeground,
    '--dsw-alias-label-secondary': secondary, '--dsw-alias-label-tertiary': tertiary,
    '--dsw-alias-label-caption': tertiary, '--dsw-alias-label-quaternary': tertiary,
    '--dsw-alias-label-dimmed': tertiary, '--dsw-alias-menu-icon': secondary,
    '--dsw-alias-border-l1': border, '--dsw-alias-border-l2': border,
    '--dsw-alias-border-l3': readable(mix(text, base, .45), [base, panel], 3.1),
    '--dsw-alias-border-l4': night ? mix(text, base, .34) : text,
    '--dsw-alias-interactive-bg-hover': hover, '--dsw-alias-interactive-bg-hover-solid': solidHover,
    '--dsw-alias-button-floating-fill': panel, '--dsw-alias-button-floating-hover': hover,
    '--dsw-alias-button-elevated-fill': chip,
    '--dsw-alias-button-primary-fill': palette.signal, '--dsw-alias-button-info-fill': palette.signal,
    '--dsw-alias-button-info-hover': safeSurface(palette.signal, signalForeground, .08),
    '--dsw-alias-brand-primary': palette.signal,
    '--dsw-alias-brand-primary-new-colorprimary-new-color': palette.signal,
    '--dsw-alias-state-business-primary': link,
    '--dsw-alias-state-business-tertiary': mix(base, palette.signal, .16),
    '--dsw-focus-ring-color': readable(palette.signal, surfaces, 3.1),
    '--dsw-specific-sidebar-fill': sidebar,
    '--dsw-alias-scrollbar-bg-l1': border, '--dsw-alias-scrollbar-bg-l2': border,
    '--dsw-alias-scrollbar-hover-l1': secondary, '--dsw-alias-scrollbar-hover-l2': secondary
  };
  const variables = {
    '--acid-lime': palette.accent, '--acid-blue': palette.signal,
    '--acid-palette-surface': palette.surface, '--acid-palette-text': palette.text,
    '--acid-accent-fore': accentForeground, '--acid-blue-fore': signalForeground,
    '--acid-accent-display': readable(palette.accent, surfaces, 3.1),
    '--acid-masthead-bg': masthead, '--acid-masthead-fore': mastheadText,
    '--acid-context-bg': context, '--acid-context-fore': contextText,
    '--acid-context-number': night ? readable(palette.accent, [context]) : contextText,
    '--acid-sidebar-bg': sidebar, '--acid-sidebar-fore': sidebarText,
    '--acid-sidebar-secondary': sidebarSecondary, '--acid-sidebar-tertiary': sidebarTertiary,
    '--acid-sidebar-hover': sidebarHover, '--acid-sidebar-active': sidebarActive,
    '--acid-sidebar-active-fore': sidebarActiveText,
    '--acid-sidebar-rule': readable(mix(sidebarText, sidebar, .45), [sidebar], 3.1),
    '--acid-sidebar-new-bg': night ? palette.accent : '#121711',
    '--acid-sidebar-new-fore': night ? accentForeground : readable(palette.accent, ['#121711']),
    '--acid-sidebar-signature': night ? readable(palette.accent, [sidebar]) : sidebarText,
    '--acid-settings-nav-bg': night ? sidebar : palette.signal,
    '--acid-settings-nav-fore': night ? sidebarText : readable(signalForeground, [palette.signal, safeSurface(palette.signal, signalForeground, .1)]),
    '--acid-settings-nav-hover': night ? sidebarHover : safeSurface(palette.signal, signalForeground, .1)
  };
  return { mode, palette, text, tokens, variables, contrast: contrast(text, base), adjusted: text !== palette.text };
}

    const TOKEN_ACTIVITY_DEFAULTS = [1000000, 10000000, 50000000];
const TOKEN_ACTIVITY_ZONE = 'Asia/Shanghai';
const TOKEN_ACTIVITY_WEEKS = 18;

function validTokenThresholds(value) {
  return Array.isArray(value) && value.length === 3 && value.every(n => Number.isSafeInteger(n) && n > 0)
    && value[0] < value[1] && value[1] < value[2];
}
function normalizeTokenThresholds(value) {
  return validTokenThresholds(value) ? [...value] : [...TOKEN_ACTIVITY_DEFAULTS];
}
// Zero is an empty day. A boundary changes color only after it is exceeded.
function tokenActivityLevel(total, thresholds) {
  if (!Number.isFinite(total) || total <= 0) return 0;
  return 1 + normalizeTokenThresholds(thresholds).filter(limit => total > limit).length;
}
function tokenDayKey(time, zone = TOKEN_ACTIVITY_ZONE) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(time);
  const get = type => parts.find(part => part.type === type).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}
function tokenActivityCalendar(now = Date.now(), weeks = TOKEN_ACTIVITY_WEEKS, zone = TOKEN_ACTIVITY_ZONE) {
  const today = tokenDayKey(now, zone), date = new Date(`${today}T12:00:00Z`);
  const mondayOffset = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - mondayOffset - (weeks - 1) * 7);
  return Array.from({ length: weeks * 7 }, (_, i) => {
    const day = new Date(date); day.setUTCDate(day.getUTCDate() + i);
    const key = day.toISOString().slice(0, 10);
    return { date: key, today: key === today, future: key > today, weekday: i % 7 };
  });
}
function foldTokenActivity(events, inheritedEventCount = 0, zone = TOKEN_ACTIVITY_ZONE) {
  const days = new Map(), format = new Intl.DateTimeFormat('en', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' });
  for (const event of events) {
    if (event.seq < inheritedEventCount || event.type !== 'assistant/message' || !Number.isFinite(event.time)) continue;
    const usage = event.data?.usage;
    // Harness uses disjoint ordinary/cache-read/cache-write input buckets.
    // Reasoning is already part of outputTokens; totalTokens is informational.
    const valid = usage && [usage.inputTokens, usage.outputTokens, usage.cacheReadTokens ?? 0, usage.cacheWriteTokens ?? 0].every(n => Number.isSafeInteger(n) && n >= 0);
    const parts = format.formatToParts(event.time), get = type => parts.find(part => part.type === type).value;
    const key = `${get('year')}-${get('month')}-${get('day')}`;
    const day = days.get(key) ?? { input: 0, output: 0, requests: 0, missingUsage: 0 };
    if (valid) { day.input += usage.inputTokens + (usage.cacheReadTokens ?? 0) + (usage.cacheWriteTokens ?? 0); day.output += usage.outputTokens; day.requests++; }
    else day.missingUsage++;
    days.set(key, day);
  }
  return days;
}

const ACTIVITY_PREF = `${ID}:token-thresholds`;
const ACTIVITY_COLLAPSED_PREF = `${ID}:token-calendar-collapsed`;
const ACTIVITY_DICTIONARIES = {
  zh: { 'activity.expand':'展开 token 日历', 'activity.collapse':'收起 token 日历', 'activity.title':'TOKEN 活动', 'activity.today':'今日', 'activity.settings':'每日 token 界限', 'activity.description':'整个应用 · 所有会话的输入 + 输出 · 北京时间每日归零。每超过一个界限，切换一种调色盘颜色。', 'activity.limit':'界限', 'activity.invalid':'请输入三个递增的正整数。', 'activity.save':'保存界限', 'activity.reset':'恢复 100万 / 1000万 / 5000万', 'activity.loading':'正在读取用量…', 'activity.unavailable':'用量暂不可用', 'activity.stale':'连接中断 · 显示上次记录', 'activity.partial':'部分会话未能读取', 'activity.missing':'部分请求未报告用量', 'activity.input':'输入', 'activity.output':'输出', 'activity.total':'总量', 'activity.empty':'无已记录用量', 'activity.future':'尚未到来', 'activity.low':'低', 'activity.high':'高', 'activity.range':'最近 18 周 · 一格一天', 'activity.scope':'含缓存输入与推理输出，不重复叠加；仅统计应用记录的提供方用量。' },
  en: { 'activity.expand':'Expand token calendar', 'activity.collapse':'Collapse token calendar', 'activity.title':'TOKEN ACTIVITY', 'activity.today':'Today', 'activity.settings':'Daily token thresholds', 'activity.description':'All application sessions · input + output · days reset at midnight Beijing time. Each exceeded threshold selects the next palette color.', 'activity.limit':'Threshold', 'activity.invalid':'Enter three increasing positive integers.', 'activity.save':'Save thresholds', 'activity.reset':'Reset 1M / 10M / 50M', 'activity.loading':'Reading usage…', 'activity.unavailable':'Usage unavailable', 'activity.stale':'Disconnected · last recorded usage', 'activity.partial':'Some sessions could not be read', 'activity.missing':'Some requests did not report usage', 'activity.input':'Input', 'activity.output':'Output', 'activity.total':'Total', 'activity.empty':'No recorded usage', 'activity.future':'Future day', 'activity.low':'Low', 'activity.high':'High', 'activity.range':'Last 18 weeks · one day per square', 'activity.scope':'Includes cached input and reasoning output without adding them twice. Counts provider usage recorded by the application.' }
};

function createTokenActivityStore(ctx) {
  let thresholds, collapsed = false;
  try { thresholds = normalizeTokenThresholds(JSON.parse(localStorage.getItem(ACTIVITY_PREF))); } catch { thresholds = normalizeTokenThresholds(); }
  try { collapsed = localStorage.getItem(ACTIVITY_COLLAPSED_PREF) === 'true'; } catch {}
  let view = { thresholds, collapsed, status: 'loading', data: null }, disposed = false, timer, controller, inFlight;
  const listeners = new Set();
  const publish = next => { if (disposed) return; view = { ...view, ...next }; for (const listener of listeners) listener(); };
  const read = async () => {
    if (disposed || document.visibilityState === 'hidden') return;
    if (inFlight) return inFlight;
    if (!ctx.connection?.rpc?.call) { publish({ status: 'unavailable' }); return; }
    controller = new AbortController();
    inFlight = (async () => {
      try {
        const result = await ctx.connection.rpc.call('/api', 'industrial-acid/token-activity', {}, controller.signal);
        if (!result.ok || !Array.isArray(result.value?.days)) throw new Error('unavailable');
        publish({ data: result.value, status: result.value.failedSessions ? 'partial' : 'ready' });
      } catch { publish({ status: view.data ? 'stale' : 'unavailable' }); }
      finally { inFlight = undefined; controller = undefined; }
    })();
    return inFlight;
  };
  const onStorage = event => {
    if (event.key === ACTIVITY_PREF || event.key === null) {
      try { publish({ thresholds: normalizeTokenThresholds(JSON.parse(localStorage.getItem(ACTIVITY_PREF))) }); } catch {}
    }
    if (event.key === ACTIVITY_COLLAPSED_PREF || event.key === null) {
      try { publish({ collapsed: localStorage.getItem(ACTIVITY_COLLAPSED_PREF) === 'true' }); } catch {}
    }
  };
  const onVisible = () => { if (document.visibilityState !== 'hidden') read(); };
  ctx.effect(() => {
    window.addEventListener('storage', onStorage); document.addEventListener('visibilitychange', onVisible);
    const disconnect = ctx.connection?.generation?.subscribe(onVisible);
    // The daily counter is a calendar, not a live meter: five minutes is enough for the HUD and
    // keeps the session-log rescan off the host while a turn is streaming.
    if (ctx.connection?.rpc?.call) { read(); timer = setInterval(read, 300000); }
    else publish({ status: 'unavailable' });
    return () => { disposed = true; if (timer !== undefined) clearInterval(timer); controller?.abort(); disconnect?.(); listeners.clear(); window.removeEventListener('storage', onStorage); document.removeEventListener('visibilitychange', onVisible); };
  }, `${ID}: daily token activity`);
  return {
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }, getSnapshot: () => view, refresh: read,
    setThresholds(value) {
      if (!validTokenThresholds(value)) return false;
      try { localStorage.setItem(ACTIVITY_PREF, JSON.stringify(value)); } catch {}
      publish({ thresholds: [...value] }); return true;
    },
    setCollapsed(value) {
      const collapsed = value === true;
      try { localStorage.setItem(ACTIVITY_COLLAPSED_PREF, String(collapsed)); } catch {}
      publish({ collapsed });
    }
  };
}
function compactTokens(value) {
  return value >= 1000000 ? `${Number((value / 1000000).toFixed(2))}M` : value >= 1000 ? `${Number((value / 1000).toFixed(1))}K` : String(value);
}
function tokenActivityRange(level, limits) {
  return level === 1 ? `≤ ${compactTokens(limits[0])}` : level === 4 ? `> ${compactTokens(limits[2])}` : `> ${compactTokens(limits[level - 2])} · ≤ ${compactTokens(limits[level - 1])}`;
}
function TokenActivitySettings({ t, store, prefix = 'acid' }) {
  const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const [draft, setDraft] = React.useState(state.thresholds.map(String));
  React.useEffect(() => setDraft(state.thresholds.map(String)), [state.thresholds]);
  const values = draft.map(value => /^\d+$/.test(value) ? Number(value) : NaN), valid = validTokenThresholds(values);
  return h('section', { className: 'acid-token-settings', 'aria-label': t('activity.settings') },
    h('h3', null, t('activity.settings')), h('p', null, t('activity.description')),
    h('div', { className: 'acid-token-thresholds' }, ...draft.map((value, i) => h('div', { key: i },
      h('label', { htmlFor: `${prefix}-token-limit-${i}` }, `${t('activity.limit')} ${i + 1}`),
      h('input', { id: `${prefix}-token-limit-${i}`, type: 'number', min: 1, step: 1, inputMode: 'numeric', value, 'data-token-limit': i, 'aria-invalid': !valid, onChange: event => setDraft(draft.map((old, n) => n === i ? event.target.value : old)) })))),
    h('div', { className: 'acid-token-settings-actions' }, h('button', { type: 'button', disabled: !valid, 'data-token-save': true, onClick: () => store.setThresholds(values) }, t('activity.save')),
      h('button', { type: 'button', 'data-token-reset': true, onClick: () => store.setThresholds(TOKEN_ACTIVITY_DEFAULTS) }, t('activity.reset'))),
    !valid ? h('p', { className: 'acid-token-error', role: 'alert' }, t('activity.invalid')) : null,
    h('p', { className: 'acid-token-scope' }, t('activity.scope')));
}
function TokenActivity({ wide, t, store, useAppearance }) {
  const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot), appearance = useAppearance();
  const [settingsOpen, setSettingsOpen] = React.useState(false), [hovered, setHovered] = React.useState(null);
  const calendarId = React.useId();
  const palette = (appearance.effectivePalettes ?? appearance.palettes)[appearance.mode], colors = [palette.surface, palette.text, palette.signal, palette.accent];
  const calendar = tokenActivityCalendar(), records = new Map(state.data?.days.map(day => [day.date, day]) ?? []);
  const days = calendar.map(day => ({ ...(records.get(day.date) ?? { input: 0, output: 0, missingUsage: 0 }), ...day }));
  const today = days.find(day => day.today), available = !!state.data;
  const dayLabel = day => `${day.date} · ${day.future ? t('activity.future') : !available ? t('activity.unavailable') : `${t('activity.total')} ${(day.input + day.output).toLocaleString()} token · ${t('activity.input')} ${day.input.toLocaleString()} · ${t('activity.output')} ${day.output.toLocaleString()}${day.missingUsage ? ` · ${t('activity.missing')}` : ''}`}`;
  const total = available ? compactTokens(today.input + today.output) : '—';
  const warning = ['loading','unavailable','partial','stale'].includes(state.status) ? t(`activity.${state.status}`) : today.missingUsage ? t('activity.missing') : null;
  const months = days.filter((day, i) => i % 7 === 0).map((day, i, all) => i === 0 || day.date.slice(0, 7) !== all[i - 1].date.slice(0, 7) ? `${Number(day.date.slice(5, 7))}月` : '');
  return h('section', { className: `acid-token-activity${wide ? '' : ' acid-token-rail'}`, 'aria-label': t('activity.title'), 'data-token-status': state.status, 'data-token-collapsed': state.collapsed,
    style: Object.fromEntries(colors.map((color, i) => [`--acid-token-color-${i + 1}`, color])) },
    wide ? h('div', { className: 'acid-token-heading' },
      h('button', { type: 'button', className: 'acid-token-toggle', 'aria-label': t(state.collapsed ? 'activity.expand' : 'activity.collapse'),
        'aria-expanded': !state.collapsed, 'aria-controls': calendarId, title: warning ?? dayLabel(today), onClick: () => { setHovered(null); store.setCollapsed(!state.collapsed); } },
        h('span', { className: 'acid-token-chevron', 'aria-hidden': true }, '›'), h('span', null, t('activity.title')), h('strong', null, `${t('activity.today')} ${total}`)),
      h('button', { type: 'button', className: 'acid-token-config', 'aria-label': t('activity.settings'), title: t('activity.settings'), onClick: () => setSettingsOpen(true) }, '⚙')) :
      h('button', { type: 'button', className: 'acid-token-rail-button', title: `${t('activity.today')} ${total} token`, 'aria-label': `${t('activity.settings')} · ${t('activity.today')} ${total} token`, onClick: () => setSettingsOpen(true) }, h('span', { 'data-token-level': available ? tokenActivityLevel(today.input + today.output, state.thresholds) : 0 }), h('small', null, total)),
    wide ? h('div', { id: calendarId, className: 'acid-token-calendar', hidden: state.collapsed },
      h('div', { className: 'acid-token-chart', onMouseLeave: () => setHovered(null) },
      h('div', { className: 'acid-token-months', 'aria-hidden': true }, ...months.map((month, i) => h('span', { key: i }, month))),
      h('div', { className: 'acid-token-grid', role: 'group', 'aria-label': t('activity.range') }, ...days.map(day => h('button', { key: day.date, type: 'button', className: 'acid-token-cell', 'data-token-date': day.date,
        'data-token-level': available ? tokenActivityLevel(day.input + day.output, state.thresholds) : 0, 'data-token-today': day.today, 'data-token-future': day.future,
        'aria-label': dayLabel(day), title: dayLabel(day), disabled: day.future, onMouseEnter: () => setHovered(day), onFocus: () => setHovered(day), onBlur: () => setHovered(null), onClick: () => setHovered(day) }))),
      hovered && !state.collapsed ? h('div', { className: 'acid-token-tooltip', role: 'tooltip' }, h('strong', null, hovered.date),
        h('span', null, !available ? t('activity.unavailable') : `${t('activity.input')} ${hovered.input.toLocaleString()} · ${t('activity.output')} ${hovered.output.toLocaleString()}`),
        h('b', null, available ? `${(hovered.input + hovered.output).toLocaleString()} token` : '—'), hovered.missingUsage ? h('span', null, t('activity.missing')) : null) : null),
      h('div', { className: 'acid-token-legend', title: t('activity.description') }, h('span', null, warning ?? `${t('activity.range')}`), h('span', { className: 'acid-token-scale' }, t('activity.low'), ...colors.map((color, i) => h('i', { key: i, style: { background: color }, title: `${tokenActivityRange(i + 1, state.thresholds)} token` })), t('activity.high')))) : null,
    settingsOpen ? h(NativeDialog, { title: t('activity.settings'), onClose: () => setSettingsOpen(false), className: 'acid-token-dialog' }, h(TokenActivitySettings, { t, store, prefix: 'acid-token-dialog' })) : null);
}

    // MARATHON // SECRET TERMINAL PROTOCOL — pure trigger logic. No DOM, no storage, no network.
// Only egg IDs and timestamps ever leave this module; composer text is read, matched and dropped.
const MARATHON_PREF = 'dsh-industrial-acid-skin:marathon';
const MARATHON_SEQUENCE = Object.freeze(['leela', 'tycho', 'durandal']);
const MARATHON_SEQUENCE_WINDOW = 180000;
const MARATHON_COOLDOWNS = Object.freeze([0, 10000, 30000, 60000]);
const MARATHON_SCOPES = Object.freeze(['full', 'composer']);
const MARATHON_DEFAULTS = Object.freeze({ enabled: true, cooldown: 10000, scope: 'full' });
// `keywords` are matched after normalizeMarathonText; `exact` eggs only fire when they are the whole input.
const MARATHON_EGGS = Object.freeze([
  { id: 'durandal', code: 'EG-01', name: 'DURANDAL', keywords: ['durandal'], duration: 11000, tone: 'green' },
  { id: 'tycho', code: 'EG-02', name: 'TYCHO', keywords: ['tycho'], duration: 8400, tone: 'red' },
  { id: 'leela', code: 'EG-03', name: 'LEELA', keywords: ['leela'], duration: 8000, tone: 'blue' },
  { id: 'thoth', code: 'EG-04', name: 'THOTH', keywords: ['thoth'], duration: 8800, tone: 'mono' },
  { id: 'rampancy', code: 'EG-05', name: 'RAMPANCY', keywords: ['rampancy'], duration: 10600, tone: 'split' },
  { id: 'tauceti', code: 'EG-06', name: 'TAU CETI', keywords: ['tau ceti iv', 'tau ceti'], duration: 9200, tone: 'nav' },
  { id: 'pfhor', code: 'EG-07', name: 'PFHOR', keywords: ['pfhor'], duration: 9000, tone: 'violet' },
  { id: 'cryo', code: 'EG-08', name: 'CRYO ARCHIVE', keywords: ['cryo archive'], duration: 9600, tone: 'ice' },
  { id: 'frog', code: 'EG-09', name: 'FROG BLAST', keywords: ['frog blast the vent core'], duration: 8400, tone: 'toy' },
  { id: 'seven', code: 'EG-10', name: 'SEVEN', keywords: ['777'], exact: true, duration: 7800, tone: 'gold' },
  { id: 'vidmaster', code: 'EG-11', name: 'VIDMASTER', keywords: ['vidmaster'], duration: 9400, tone: 'bone' },
  { id: 'mida', code: 'EG-12', name: 'MIDA', keywords: ['mida'], duration: 9400, tone: 'agit' },
  { id: 'traxus', code: 'EG-13', name: 'TRAXUS', keywords: ['traxus'], duration: 9600, tone: 'corp' },
  { id: 'jjaro', code: 'EG-14', name: 'JJARO', keywords: ['jjaro'], duration: 9400, tone: 'ancient' },
  { id: 'wrkncacnter', code: 'EG-15', name: "W'RKNCACNTER", keywords: ["w'rkncacnter"], duration: 9800, tone: 'void' },
  { id: 'null', code: 'EG-16', name: 'NULL TRANSMISSION', keywords: ['null//transmit.err'], duration: 9800, tone: 'null' }
].map(egg => Object.freeze({ exact: false, ...egg, keywords: Object.freeze(egg.keywords) })));
const MARATHON_FINALE = Object.freeze({ id: 'threeai', code: 'EG-∞', name: 'THREE AI PROTOCOL // RAMPANCY', duration: 18400, tone: 'green' });
const MARATHON_BY_ID = new Map([...MARATHON_EGGS, MARATHON_FINALE].map(egg => [egg.id, egg]));

// Fold widths, case and the apostrophes autocorrect/IMEs substitute, keep every other character as typed.
function normalizeMarathonText(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase()
    .replace(/[‘’ʼʹ`´＇]/g, "'")
    .replace(/[ ​ - 　\s]+/gu, ' ').trim();
}
const MARATHON_WORD = /[\p{Script=Latin}\p{N}_']/u;
// Sentence punctuation after a keyword counts as "finished"; inner keyword symbols (/, ., ') are never stripped.
const MARATHON_TRAIL = /[\s,!?;:…。，！？；：、~～]+$/u;
const MARATHON_PATTERNS = MARATHON_EGGS.flatMap(egg => egg.keywords.map(keyword => ({ egg, keyword })))
  .sort((a, b) => b.keyword.length - a.keyword.length);

/**
 * Match a whole composer value against the catalog.
 * kind 'full': the input is exactly the keyword. kind 'tail': the input ends with a standalone keyword.
 */
function matchMarathonKeyword(raw) {
  const text = normalizeMarathonText(raw);
  if (!text || text.length > 400) return null;
  for (const { egg, keyword } of MARATHON_PATTERNS) if (text === keyword) return { id: egg.id, keyword, kind: 'full' };
  // A trailing period may belong to a keyword (null//transmit.err.) so strip it only after the exact pass.
  const tail = text.replace(MARATHON_TRAIL, '').replace(/\.+$/, '');
  for (const { egg, keyword } of MARATHON_PATTERNS) {
    if (egg.exact || !tail.endsWith(keyword)) continue;
    const before = tail.slice(0, tail.length - keyword.length);
    if (before === '' || !MARATHON_WORD.test(before.at(-1))) return { id: egg.id, keyword, kind: before === '' ? 'full' : 'tail' };
  }
  return null;
}

function normalizeMarathonState(raw) {
  const value = raw && typeof raw === 'object' ? raw : {};
  const known = id => MARATHON_EGGS.some(egg => egg.id === id);
  const sequence = value.sequence && Number.isInteger(value.sequence.step) && value.sequence.step >= 0 && value.sequence.step < MARATHON_SEQUENCE.length && Number.isFinite(value.sequence.at)
    ? { step: value.sequence.step, at: value.sequence.at } : { step: 0, at: 0 };
  return {
    v: 1,
    enabled: typeof value.enabled === 'boolean' ? value.enabled : MARATHON_DEFAULTS.enabled,
    cooldown: MARATHON_COOLDOWNS.includes(value.cooldown) ? value.cooldown : MARATHON_DEFAULTS.cooldown,
    // 'full' covers the whole Harness window; 'composer' keeps the input area clear.
    scope: MARATHON_SCOPES.includes(value.scope) ? value.scope : MARATHON_DEFAULTS.scope,
    discovered: [...new Set(Array.isArray(value.discovered) ? value.discovered.filter(known) : [])],
    sequence,
    unlocked: Number.isFinite(value.unlocked) && value.unlocked > 0 ? value.unlocked : 0
  };
}

/**
 * Advance LEELA → TYCHO → DURANDAL. Any other egg, a wrong order or an expired window resets progress.
 * Returns the next sequence and whether this trigger completed the protocol.
 */
function advanceMarathonSequence(sequence, id, now, window = MARATHON_SEQUENCE_WINDOW) {
  const live = sequence && sequence.step > 0 && now - sequence.at <= window ? sequence.step : 0;
  if (id === MARATHON_SEQUENCE[live]) {
    if (live === MARATHON_SEQUENCE.length - 1) return { sequence: { step: 0, at: 0 }, step: MARATHON_SEQUENCE.length, complete: true };
    return { sequence: { step: live + 1, at: now }, step: live + 1, complete: false };
  }
  if (id === MARATHON_SEQUENCE[0]) return { sequence: { step: 1, at: now }, step: 1, complete: false };
  return { sequence: { step: 0, at: 0 }, step: 0, complete: false };
}

/**
 * Debounced gate between composer input and the director. It never stores text: after a match it keeps
 * only the egg ID as "spent" until that keyword leaves the composer, so continuing to type cannot re-fire.
 */
function createMarathonGate({ cooldown = () => MARATHON_DEFAULTS.cooldown, now = () => Date.now(), globalGap = 1200, bypass = () => false } = {}) {
  const lastFired = new Map();
  let spent = null, lastAny = -Infinity;
  return {
    evaluate(raw) {
      const match = matchMarathonKeyword(raw);
      if (!match) { spent = null; return null; }
      if (spent === match.id) return null;
      const time = now(), wait = cooldown();
      // The protocol finale must not be swallowed by an earlier stand-alone DURANDAL cooldown.
      if (!bypass(match.id) && (time - lastAny < globalGap || time - (lastFired.get(match.id) ?? -Infinity) < wait)) return null;
      spent = match.id; lastAny = time; lastFired.set(match.id, time);
      return match;
    },
    release() { spent = null; },
    reset() { spent = null; lastAny = -Infinity; lastFired.clear(); }
  };
}

// Composer fields only: the native Lexical editor, or the documented textarea fallback. Never passwords.
// Resolved per use so the gate follows the running build instead of the one at load time.
const marathonInput = () => moduleSelector('[data-composer-input=true],textarea[data-composer-input],[data-composer-card=true] textarea,.RlGAzG_card textarea');
function marathonComposerText(node) {
  if (!node || node.type === 'password' || node.getAttribute?.('type') === 'password') return null;
  if (node.getAttribute?.('autocomplete')?.includes('password')) return null;
  if (typeof node.value === 'string' && node.tagName === 'TEXTAREA') return node.value;
  return node.isContentEditable === false ? null : node.textContent ?? null;
}

// MARATHON // SECRET TERMINAL PROTOCOL — director, timeline and scenes.
// The stage is one disposable fixed layer. Native nodes are only touched by cancellable WAAPI animations.
// Resolved per use: the stage may open long after load, when the composer finally exists.
const marathonCard = () => moduleSelector('[data-composer-card=true],.RlGAzG_card');
// CSS-module hashes change between DSH builds; match the stable local class name instead.
const MARATHON_FRAME = '[class*="_centerCol"]';
const MX_EASE = 'cubic-bezier(.2,.8,.2,1)';
const MX_FLASH_GAP = 340, MX_FLASH_PEAK = .35, MX_STILL_HOLD = 3400, MX_BURST_MAX = 6;

function mxRandom(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const mxEscape = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** One cancellable timeline per show. Every animation, timer and flash is tracked for skip and QA. */
function marathonTimeline(stage, motion) {
  const animations = [], timers = [], flashes = [], bursts = [], nodes = [], cleanups = [];
  // Flashes and glitch bursts share one budget so their combined rate stays under 3 pulses per second.
  const crowded = at => [...flashes, ...bursts].some(time => Math.abs(time - at) < MX_FLASH_GAP);
  const tl = {
    motion, full: motion === 'full', ended: false, flashes, bursts,
    play(node, frames, duration, at = 0, options = {}) {
      if (!node?.animate || tl.ended) return null;
      // endDelay: Chromium can report "finished" at end − ε, inside the active phase, which leaves
      // steps(…, end) one step short; 1ms keeps the settled state in the after-phase fill.
      const animation = node.animate(frames, { duration: Math.max(1, duration), delay: Math.max(0, at), endDelay: 1, easing: options.ease || MX_EASE, fill: options.fill || 'both', iterations: options.iterations ?? 1, direction: options.direction || 'normal', ...(options.pseudo ? { pseudoElement: options.pseudo } : {}) });
      animation.finished.catch(() => {}); animations.push(animation); return animation;
    },
    at(ms, callback) { timers.push(setTimeout(() => { if (!tl.ended) callback(); }, Math.max(0, ms))); },
    type(node, text, at, step = 18) {
      // Progress comes from elapsed time, so throttled timers (a backgrounded window) catch up instead of lagging the animations.
      tl.at(at, () => {
        const start = performance.now(); node.classList.add('mx-caret');
        const tick = () => {
          if (tl.ended) return;
          const index = Math.min(text.length, Math.floor((performance.now() - start) / step) + 1);
          node.textContent = text.slice(0, index);
          if (index < text.length) timers.push(setTimeout(tick, step)); else node.classList.remove('mx-caret');
        };
        tick();
      });
      return at + text.length * step;
    },
    // Characters resolve left to right; unresolved cells cycle through a fixed glyph set.
    scramble(node, text, at, duration, set = '▚▞▙▟█░▒▓<>/\\#%&@$') {
      const random = mxRandom(text.length * 977 + at);
      tl.at(at, () => {
        const start = performance.now();
        const tick = () => {
          if (tl.ended) return;
          const p = Math.min(1, (performance.now() - start) / duration), solved = Math.floor(p * text.length);
          node.textContent = [...text].map((c, i) => i < solved || c === ' ' ? c : set[Math.floor(random() * set.length)]).join('');
          if (p < 1) timers.push(setTimeout(tick, 45));
        };
        tick();
      });
      return at + duration;
    },
    count(node, from, to, at, duration, format = value => value.toFixed(0)) {
      tl.at(at, () => {
        const start = performance.now();
        const tick = () => { if (tl.ended) return; const p = Math.min(1, (performance.now() - start) / duration), e = 1 - (1 - p) ** 3; node.textContent = format(from + (to - from) * e); if (p < 1) timers.push(setTimeout(tick, 50)); };
        tick();
      });
    },
    // Photosensitivity guard: at most one pulse per 340ms (< 3/s) and a capped peak opacity.
    flash(node, at, duration = 160, peak = .3) {
      if (!tl.full || crowded(at)) return null;
      flashes.push(at);
      return tl.play(node, [{ opacity: 0 }, { opacity: Math.min(MX_FLASH_PEAK, peak) }, { opacity: 0 }], duration, at, { ease: 'linear', fill: 'none' });
    },
    allowBurst(at) {
      if (motion === 'off' || bursts.length >= MX_BURST_MAX || crowded(at)) return false;
      bursts.push(at); return true;
    },
    // A few characters drop to block glyphs for a couple of ticks, then the original text returns.
    corrupt(node, at, ticks = 3, step = 55) {
      tl.at(at, () => {
        const original = node.textContent, random = mxRandom(original.length * 13 + Math.round(at)), set = '▚▞▙▟█░▒▓#%&@/\\<>';
        let k = 0;
        const tick = () => {
          if (tl.ended) return;
          if (k++ >= ticks) { node.textContent = original; return; }
          node.textContent = [...original].map(c => c !== ' ' && random() < .24 ? set[Math.floor(random() * set.length)] : c).join('');
          timers.push(setTimeout(tick, step));
        };
        tick();
      });
    },
    // A frame loop on the show's clock; returning false ends it. Cancelled with the show.
    loop(fn) {
      let id = 0; const start = performance.now();
      const step = now => { if (tl.ended || fn(now - start) === false) return; id = requestAnimationFrame(step); };
      id = requestAnimationFrame(step); cleanups.push(() => cancelAnimationFrame(id));
    },
    // Nodes placed outside the stage (copies laid over native chrome) and undo steps for the show.
    own(node) { nodes.push(node); return node; },
    cleanup(fn) { cleanups.push(fn); },
    cancel() {
      tl.ended = true; for (const id of timers) clearTimeout(id); for (const animation of animations) animation.cancel(); timers.length = 0; animations.length = 0;
      for (const node of nodes.splice(0)) node.remove();
      for (const fn of cleanups.splice(0).reverse()) { try { fn(); } catch (error) { console.warn('[industrial-acid] secret terminal cleanup failed', error); } }
    }
  };
  return tl;
}

function marathonNode(parent, className, html = '', tag = 'div') {
  const node = document.createElement(tag); node.className = className; if (html) node.innerHTML = html; parent.append(node); return node;
}

/* ───────── Scene toolkit ─────────
   Every egg is its own scene grown from its background; these are only the shared tools.
   Native chrome is never written to: text changes happen on copies laid over the original (which
   a WAAPI animation hides until the show ends), state lives on the stage, and the skin's colour is
   borrowed through one removable <style>, so a palette change mid-show is never clobbered. */
const MX_COLOR = Object.freeze({
  durandal: '#C6F500', tycho: '#FF2D3A', leela: '#2B9BFF', thoth: '#ECECE8', rampancy: '#FF2D78', tauceti: '#00D1E0', pfhor: '#9B4DFF', cryo: '#9FE8FF',
  frog: '#00F5A0', seven: '#FFE600', vidmaster: '#E8DCC0', mida: '#FF6A1A', traxus: '#FFB000', jjaro: '#D9B26A', wrkncacnter: '#B44DFF', null: '#ECECE8', threeai: '#C6F500'
});
const MX_POOL = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%';
const mxRect = node => node.getBoundingClientRect();
const mxHash = (a, b) => { let h = Math.imul(a ^ Math.imul(b, 0x9E3779B1), 0x85EBCA6B) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const mxSeeded = text => mxRandom([...text].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
const mxFrame = () => document.querySelector(MARATHON_FRAME);
const mxShell = () => [...document.querySelectorAll(moduleSelector('.mP3x-q_frame'))].find(node => !node.closest('[data-acid-motion-owned]')) || mxFrame()?.parentElement || null;
const mxVisible = node => { if (!node?.getClientRects().length) return false; const r = mxRect(node); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };

function mxA(tl, node, frames, duration, { delay = 0, easing = 'linear', fill = 'forwards', iterations = 1 } = {}) {
  return tl.play(node, frames, duration, delay, { ease: easing, fill, iterations });
}
function mxEl(s, className, html = '', parent = s.layer, tag = 'div') {
  const node = marathonNode(parent, className, html, tag);
  if (!s.stage.contains(node)) s.tl.own(node);
  return node;
}
function mxPlace(node, r) { Object.assign(node.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); return node; }
// Hide a native node for the rest of the show; the animation's cancel hands it back.
function mxHide(tl, node, at = 0) { if (node) mxA(tl, node, [{ opacity: 0 }, { opacity: 0 }], 60000, { delay: at }); }
function mxShake(s, px = 4, ms = 160) {
  const shell = mxShell(); if (!s.tl.full || !shell) return;
  mxA(s.tl, shell, [{ transform: 'none' }, { transform: `translate(0,${px}px)` }, { transform: `translate(${-px / 2}px,${-px / 2}px)` }, { transform: 'none' }], ms, { easing: 'steps(3,end)', fill: 'none' });
}
// Letters wait in the Acid Cipher script and lock one by one, left to right.
function mxDecode(s, el, text, at = 0, span = 360) {
  if (!el) return;
  s.tl.at(at, () => {
    el.textContent = ''; const letters = [];
    for (const c of text) { const cell = document.createElement('i'); cell.className = 'mx-ch'; cell.textContent = c; if (c.trim()) { cell.dataset.cipher = ''; letters.push(cell); } el.append(cell); }
    letters.forEach((cell, i) => s.tl.at(span * i / Math.max(1, letters.length - 1), () => { delete cell.dataset.cipher; }));
  });
}
const mxType = (s, el, text, at = 0, cps = 42) => el ? s.tl.type(el, text, at, 1000 / cps) : at;
const mxScramble = (s, el, text, at = 0, duration = 300) => el ? s.tl.scramble(el, text, at, duration, MX_POOL) : at;
// The egg's colour stands in for the workspace colour while it plays.
function mxTone(s, color, ink = '#0B0C0D') {
  const style = document.createElement('style');
  style.textContent = `:root{--acid-ws-context:${color}!important;--acid-ws-context-fore:${ink}!important;--mf-ws:${color}!important}`;
  document.head.append(style); s.tl.own(style);
  s.stage.style.setProperty('--mx-c', color); s.stage.style.setProperty('--mx-c-ink', ink);
}
function mxBlur(s, { at = 0, out, blur = 10, dim = .45 } = {}) {
  const node = mxEl(s, 'mx-blur'); node.style.setProperty('--mx-blur', blur + 'px'); node.style.setProperty('--mx-dim', dim);
  s.tl.at(at, () => { node.dataset.on = ''; }); if (out != null) s.tl.at(out, () => { delete node.dataset.on; });
  return node;
}
function mxCanvas(s, r, className = 'mx-canvas') {
  const c = mxPlace(mxEl(s, className, '', s.layer, 'canvas'), r), dpr = devicePixelRatio || 1;
  c.width = Math.max(1, r.width * dpr); c.height = Math.max(1, r.height * dpr);
  const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
  return { c, ctx, W: r.width, H: r.height };
}
const mxViewport = () => ({ left: 0, top: 0, width: innerWidth, height: innerHeight });
// Two dot rings race out across the whole window from the conversation's centre.
function mxShockwave(s, tone) {
  if (!s.tl.full) return;
  const fr = mxFrame() ? mxRect(mxFrame()) : mxViewport(), { c, ctx, W, H } = mxCanvas(s, mxViewport()), P = 12, D = 900;
  const cx = fr.left + fr.width / 2, cy = fr.top + fr.height / 2, maxD = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
  s.tl.loop(t => {
    if (t > D) { c.remove(); return false; }
    ctx.clearRect(0, 0, W, H);
    const R1 = (1 - (1 - Math.min(1, t / 640)) ** 3) * maxD, R2 = (1 - (1 - Math.max(0, Math.min(1, (t - 140) / 700))) ** 3) * maxD, a = 1 - t / D;
    const p1 = new Path2D(), p2 = new Path2D();
    for (let y = P / 2; y < H; y += P) for (let x = P / 2; x < W; x += P) {
      const d = Math.hypot(x - cx, y - cy);
      if (Math.abs(d - R1) < 22) { const r = 1.2 + 3 * (1 - Math.abs(d - R1) / 22); p1.moveTo(x + r, y); p1.arc(x, y, r, 0, 7); }
      else if (R2 > 0 && Math.abs(d - R2) < 9) { p2.moveTo(x + 1.6, y); p2.arc(x, y, 1.6, 0, 7); }
    }
    ctx.globalAlpha = a; ctx.fillStyle = tone; ctx.fill(p1); ctx.globalAlpha = a * .7; ctx.fillStyle = '#ECECE8'; ctx.fill(p2); ctx.globalAlpha = 1;
  });
}
// A copy laid exactly over a native node, inside the same parent so the skin's styles still
// apply; the original is hidden until the show ends. Scenes write only on the copy.
function mxLay(s, node, loose = false) {
  if (!node?.parentElement || !mxVisible(node)) return null;
  const r = mxRect(node), op = node.offsetParent || document.body, o = mxRect(op), copy = node.cloneNode(true);
  copy.querySelectorAll('.acid-fx,[data-acid-motion-owned]').forEach(n => n.remove());
  copy.setAttribute('aria-hidden', 'true'); copy.inert = true; copy.dataset.acidMotionOwned = '';
  // Grid placement on the copy's classes would make its grid area the containing block (and a
  // transformed ancestor would too), so the first guess is measured and the difference corrected.
  // The skin pins much of the masthead with !important, so the copy's placement is set the same way.
  let left = r.left - o.left - op.clientLeft, top = r.top - o.top - op.clientTop;
  const pin = props => { for (const [k, v] of Object.entries(props)) copy.style.setProperty(k, v, 'important'); };
  pin({ position: 'absolute', 'grid-area': 'auto', inset: 'auto', left: left + 'px', top: top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0', 'pointer-events': 'none', 'z-index': '3', transform: 'none', translate: 'none' });
  // Text copies may grow: an egg's words are often longer than what they replace.
  if (loose) pin({ width: 'auto', 'min-width': r.width + 'px', 'max-width': 'none', height: 'auto', 'white-space': 'nowrap', overflow: 'visible', 'text-overflow': 'clip' });
  node.parentElement.append(copy); s.tl.own(copy);
  const c = mxRect(copy); left += r.left - c.left; top += r.top - c.top;
  pin({ left: left + 'px', top: top + 'px' });
  mxHide(s.tl, node);
  return copy;
}
// Borrow the masthead piece by piece. Parts of the slab are placed against the whole masthead,
// not against the slab, so copying the slab as one block would carry them off; every text the
// scene writes gets its own copy laid over its own original instead.
function mxHud(s) {
  const lay = selector => mxLay(s, document.querySelector('.acid-masthead ' + selector), true);
  const fields = [...document.querySelectorAll('.acid-masthead .acid-hud-field')].filter(mxVisible)
    .map(f => ({ label: mxLay(s, f.querySelector('span'), true), value: mxLay(s, f.querySelector('b'), true) }));
  return { index: lay('#workspace-index'), name: lay('.acid-context-title'), meta: lay('.acid-meta'), path: lay('.acid-context-path'), fields };
}
function mxHudSet(s, H, { meta, name, path, index, fields } = {}, at = 0) {
  s.tl.at(at, () => {
    if (meta) mxScramble(s, H.meta, meta, 0, 260);
    if (name) mxDecode(s, H.name, name, 60, 380);
    if (path) { if (H.path) H.path.textContent = ''; mxType(s, H.path, path, 160, 60); }
    if (index && H.index) paintDigits(H.index, index);
    fields?.forEach((v, k) => { const f = H.fields[k]; if (!f || !v) return; s.tl.at(200 + k * 90, () => { if (v[0]) mxScramble(s, f.label, v[0], 0, 160); if (v[1]) mxScramble(s, f.value, v[1], 0, 200); }); });
  });
}
// A light copy of a region for tearing and tiling. Off-screen children become sized placeholders,
// so a long transcript costs no more than what is on screen; scroll offsets are kept by path.
function mxSnapshot(node) {
  if (!node) return null;
  // Inherited type and ink come from the region's real context, not from the stage it is mounted in.
  const vr = mxRect(node), scrolls = [], root = node.cloneNode(false), cs = getComputedStyle(node);
  const inherit = { font: cs.font, color: cs.color, letterSpacing: cs.letterSpacing, textAlign: cs.textAlign, background: cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? getComputedStyle(document.body).backgroundColor : cs.backgroundColor };
  const note = (o, path) => { if (o.scrollTop || o.scrollLeft) scrolls.push({ path, top: o.scrollTop, left: o.scrollLeft }); };
  const walk = (o, c, path) => {
    note(o, path);
    for (const ch of o.childNodes) {
      if (ch.nodeType !== 1) { c.append(ch.cloneNode(false)); continue; }
      if (ch.matches('.acid-fx,[data-acid-motion-owned],canvas,iframe,video,script,.mx-stage')) continue;
      const r = mxRect(ch), at = [...path, c.childNodes.length];
      if (r.height > 0 && (r.bottom < vr.top - 40 || r.top > vr.bottom + 40)) {
        const cs = getComputedStyle(ch), ph = document.createElement('div');
        ph.style.cssText = `display:${cs.display === 'inline' ? 'inline-block' : cs.display};width:${r.width}px;height:${r.height}px;margin:${cs.margin};flex:${cs.flex};visibility:hidden`;
        c.append(ph); continue;
      }
      const cc = ch.cloneNode(false); c.append(cc); walk(ch, cc, at);
    }
  };
  walk(node, root, []);
  for (const el of [root, ...root.querySelectorAll('[id],[data-slot]')]) { el.removeAttribute('id'); el.removeAttribute('data-slot'); }
  return {
    rect: vr,
    // A fresh copy sized to the region, shifted so (x, y) of the region sits at its parent's origin.
    mount(parent, x = 0, y = 0) {
      const copy = root.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); copy.inert = true; copy.dataset.acidMotionOwned = '';
      Object.assign(copy.style, inherit, { position: 'absolute', left: -x + 'px', top: -y + 'px', width: vr.width + 'px', height: vr.height + 'px', margin: '0', visibility: 'visible', transform: 'none', filter: 'none', boxSizing: 'border-box' });
      parent.append(copy);
      for (const { path, top, left } of scrolls) { let n = copy; for (const i of path) n = n?.childNodes[i]; if (n) { n.scrollTop = top; n.scrollLeft = left; } }
      return copy;
    }
  };
}
// The blocks a scene may push around: visible, sizeable, not nested in one another.
function mxBlocks(limit = 6) {
  const frame = mxFrame(); if (!frame) return [];
  const card = document.querySelector(marathonCard());
  const found = [...frame.querySelectorAll('h1,h2,h3,p,pre,ul,ol,table,blockquote,img,[data-composer-card]')]
    .filter(n => mxVisible(n) && !n.closest('[data-acid-motion-owned],.mx-stage') && (n === card || !card?.contains(n)))
    .map(n => ({ n, r: mxRect(n) })).filter(({ r }) => r.width > 60 && r.height > 12);
  const chosen = [];
  for (const item of found.sort((a, b) => b.r.width * b.r.height - a.r.width * a.r.height)) {
    if (chosen.some(c => c.n.contains(item.n) || item.n.contains(c.n))) continue;
    chosen.push(item); if (chosen.length >= limit) break;
  }
  return chosen.sort((a, b) => a.r.top - b.r.top).map(c => c.n);
}
// A voice box: header strip plus typed lines.
function mxVoice(s, className, name, sub) {
  const box = mxEl(s, 'mx-voice ' + className, `<header><b>${mxEscape(name)}</b><span>${mxEscape(sub)}</span></header><div></div>`);
  const lines = box.querySelector('div');
  return { box, say(text, at, cps = 40) { s.tl.at(at, () => { const p = document.createElement('p'); lines.append(p); mxType(s, p, text, 0, cps); }); }, clear(at) { s.tl.at(at, () => lines.replaceChildren()); } };
}
// A stamp that prints left to right.
const mxStamp = (s, node, at, duration = 300) => mxA(s.tl, node, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], duration, { delay: at, easing: 'steps(6,end)', fill: 'both' });
const mxFadeOut = (s, node, at, duration = 300) => mxA(s.tl, node, [{ opacity: 1 }, { opacity: 0 }], duration, { delay: at, easing: 'steps(4,end)' });
const mxWorkspaces = () => [...document.querySelectorAll('[data-acid-ws-strip]')].filter(mxVisible).map(group => {
  const row = group.querySelector('[data-row-key^="workspace:"]'), label = (row?.getAttribute('aria-label') || '').replace(/^\d+\s*/, '').split(' · ')[0];
  return { node: group, name: label || '—', color: getComputedStyle(group).getPropertyValue('--acid-ws-id').trim() || '#ECECE8' };
});

/* ───────── EG-01 DURANDAL — the doors ─────────
   The AI who ran the Marathon's doors. He locks every control you own, slams the bulkheads shut,
   talks to you through them, plays with them, then blows them all open past the window and leaves. */
function mxDurandal(s, { lines, chromeAt = 0 } = {}) {
  const tl = s.tl, N = 4, color = MX_COLOR.durandal, top = document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? 0;
  tl.at(chromeAt, () => mxTone(s, color));
  const stage = mxEl(s, 'mx-dd-stage', Array.from({ length: N }, (_, k) => `<div class="mx-dd-col">
    <div class="mx-dd-leaf top"><b class="mx-dd-id">07-${'ABCD'[k]}</b><span class="mx-dd-led"></span><i class="mx-dd-hazard"></i></div>
    <div class="mx-dd-leaf bottom"><i class="mx-dd-hazard"></i><span class="mx-dd-led"></span><small class="mx-dd-plate">UESC MARATHON · DECK 3 · BULKHEAD ${k + 1}/${N}</small></div></div>`).join(''));
  stage.style.top = top + 'px';
  const cols = [...stage.querySelectorAll('.mx-dd-col')], pos = cols.map(() => 101);
  cols.forEach(c => c.setAttribute('data-open', ''));
  // Heavy machinery: a held breath, fast travel, a hard stop with a bounce.
  const door = (k, to, ms, at) => tl.at(at, () => {
    const from = pos[k], [a, b] = cols[k].querySelectorAll('.mx-dd-leaf'); pos[k] = to;
    const kf = sign => [{ transform: `translateY(${sign * from}%)` }, { transform: `translateY(${sign * from}%)`, offset: .18 }, { transform: `translateY(${sign * (to + (to < from ? -2 : 2))}%)`, offset: .86 }, { transform: `translateY(${sign * to}%)` }];
    mxA(tl, a, kf(-1), ms, { easing: 'cubic-bezier(.75,0,1,1)' }); mxA(tl, b, kf(1), ms, { easing: 'cubic-bezier(.75,0,1,1)' });
    cols[k].toggleAttribute('data-open', to > 0);
    if (to === 0) tl.at(ms * .86, () => { mxShake(s, 3); mxA(tl, cols[k].querySelector('.mx-dd-spark') || mxEl(s, 'mx-dd-spark', '', cols[k]), [{ opacity: 1, transform: 'scaleX(1)' }, { opacity: 0, transform: 'scaleX(1.4)' }], 200, { easing: 'steps(2,end)' }); });
  });
  // 1 · He takes the keys: every control you own is tagged LOCK, one after another.
  const owned = [...document.querySelectorAll('.acid-masthead button, [data-acid-ws-strip], ' + marathonCard())].filter(n => mxVisible(n) && !n.closest('[data-acid-motion-owned]')).slice(0, 40);
  const locks = owned.map((n, i) => { const r = mxRect(n), lock = mxPlace(mxEl(s, 'mx-dd-lock', '<i>LOCK</i>'), r); lock.style.visibility = 'hidden'; tl.at(80 + i * (1000 / owned.length), () => { lock.style.visibility = ''; mxA(tl, lock.firstChild, [{ transform: 'scale(1.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], 120, { easing: 'steps(2,end)' }); }); return lock; });
  tl.at(chromeAt, () => { const H = mxHud(s); s.hud = H; mxHudSet(s, H, { meta: 'DOOR CONTROL // OVERRIDE', name: 'DURANDAL', path: 'ALL BULKHEADS · MANUAL · ME', index: 'D07' }, 200); });
  // 2 · Bulkheads slam, outside in.
  [0, 3, 1, 2].forEach((k, i) => door(k, 0, 300, 1300 + i * 280));
  // 3 · He talks through the closed doors.
  const voice = mxVoice(s, 'mx-dd-voice', 'DURANDAL', 'DOOR CONTROL · CHANNEL 07'); voice.box.style.visibility = 'hidden';
  tl.at(2600, () => { voice.box.style.visibility = ''; mxA(tl, voice.box, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], 220, { easing: 'steps(5,end)' }); });
  (lines ?? ['> You call this your workspace.', '> I call it a room.', '> Every room on this ship has a door.', '> Guess who holds them.']).forEach((text, k) => voice.say(text, [2750, 3700, 4350, 5400][k], 38));
  // 4 · He plays with them: slits open on a whim, the page flickers through, slam.
  [[1, 38, 6400], [2, 16, 6750], [0, 60, 7000], [1, 0, 7120], [3, 30, 7300], [2, 0, 7420], [0, 0, 7600], [3, 0, 7700]].forEach(([k, to, at]) => door(k, to, to ? 180 : 140, at));
  voice.clear(6300); voice.say('> Open. Shut. Open.', 6350, 30); voice.say('> I could do this forever. I would rather leave.', 7000, 44);
  // 5 · Exit: every door blows out past the window; the number flips to infinity.
  mxFadeOut(s, voice.box, 8150, 120);
  [1, 2, 0, 3].forEach((k, i) => door(k, 140, 220, 8250 + i * 70));
  tl.at(8300, () => { mxShockwave(s, color); if (s.hud?.index) paintDigits(s.hud.index, '∞'); mxShake(s, 6, 220); });
  mxBlur(s, { at: 8380, out: 10300, blur: 12, dim: .5 });
  const free = mxEl(s, 'mx-dd-free'); mxDecode(s, free, 'I AM FREE.', 8450, 260);
  tl.at(9300, () => { if (s.hud?.path) { s.hud.path.textContent = ''; mxType(s, s.hud.path, 'DURANDAL WAS HERE.', 0, 40); } });
  // 6 · The locks fall off in reverse; the room is yours again.
  locks.slice().reverse().forEach((lock, i) => tl.at(9500 + i * (700 / Math.max(1, locks.length)), () => lock.remove()));
  mxFadeOut(s, free, 10300, 400);
}

/* ───────── EG-02 TYCHO — taken apart, put back wrong ─────────
   Captured, dismantled and reassembled. The conversation is cut into twelve pieces along a red
   grid, put back in the wrong places (some upside down) twice, the HUD fields swap among
   themselves, then the seams are stitched in red and everything snaps home — scars showing. */
function mxTycho(s, { dur = MARATHON_BY_ID.get('tycho').duration } = {}) {
  const tl = s.tl, frame = mxFrame(); mxTone(s, MX_COLOR.tycho);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'INTRUSION // PRIORITY ALPHA', name: 'TYCHO', index: 'T02' }, 100);
  const voice = mxVoice(s, 'mx-ty-voice', 'TYCHO', 'REASSEMBLED · BUILD 2');
  ['> THEY TOOK ME APART.', '> THEY PUT ME BACK WRONG.', '> I REMEMBER EVERY SEAM.', '> NOW YOU HAVE SEAMS TOO.'].forEach((t, k) => voice.say(t, [1000, 1900, 2900, 3800][k], 64));
  voice.say('> SEAMS HOLD. FOR NOW.', 6000, 64);
  if (frame) voice.box.style.left = mxRect(frame).left + 24 + 'px';
  const snap = mxSnapshot(frame);
  if (snap) {
    const r = snap.rect, C = 4, RW = 3, w = r.width / C, h = r.height / RW, rnd = mxSeeded('tycho'), tiles = [];
    const box = mxPlace(mxEl(s, 'mx-ty-box'), r); box.style.setProperty('--mx-tw', w + 'px'); box.style.setProperty('--mx-th', h + 'px'); box.style.visibility = 'hidden';
    for (let j = 0; j < RW; j++) for (let i = 0; i < C; i++) {
      const t = mxEl(s, 'mx-ty-tile', '', box); Object.assign(t.style, { left: i * w + 'px', top: j * h + 'px', width: w + 'px', height: h + 'px' });
      snap.mount(t, i * w, j * h);
      tiles.push({ t, i, j, dx: (i - (C - 1) / 2) * 34 + (rnd() - .5) * 30, dy: (j - (RW - 1) / 2) * 30 + (rnd() - .5) * 20, rot: (rnd() - .5) * 10 });
    }
    tl.at(240, () => { box.style.visibility = ''; }); mxHide(tl, frame, 260);
    tiles.forEach((p, k) => mxA(tl, p.t, [{ transform: 'none' }, { transform: `translate(${p.dx}px,${p.dy}px) rotate(${p.rot}deg)` }], 260, { delay: 320 + k * 25, easing: 'steps(4,end)' }));
    const shuffle = seed => { const r2 = mxSeeded(seed), a = tiles.map((_, k) => k); for (let k = a.length - 1; k > 0; k--) { const m = r2() * (k + 1) | 0; [a[k], a[m]] = [a[m], a[k]]; } return a; };
    const wrong = (perm, flips, at) => tiles.forEach((p, k) => {
      const q = tiles[perm[k]], flip = flips.includes(k) ? (k % 2 ? ' rotate(180deg)' : ' scaleX(-1)') : '';
      mxA(tl, p.t, [{ transform: `translate(${(q.i - p.i) * w}px,${(q.j - p.j) * h}px)${flip}` }], 220, { delay: at + k * 60, easing: 'steps(3,end)' });
    });
    wrong(shuffle('tycho-a'), [2, 7], 1200); tl.at(1300, () => mxShake(s, 4));
    wrong(shuffle('tycho-b'), [4, 9, 11], 2800); tl.at(2900, () => mxShake(s, 5));
    tl.at(5300, () => { box.dataset.stitch = ''; });
    tiles.forEach((p, k) => mxA(tl, p.t, [{ transform: 'none' }], 150, { delay: 5450 + k * 40, easing: 'steps(2,end)' }));
    tl.at(5500, () => mxShake(s, 7, 200));
    mxFadeOut(s, box, dur - 900); mxFadeOut(s, voice.box, dur - 900);
    tl.at(dur - 600, () => { box.remove(); });
  }
  // The HUD fields trade places, like his memory.
  const pool = H.fields.map(f => [f.label?.textContent, f.value?.textContent]);
  for (let k = 0; k < 10; k++) tl.at(3600 + k * 150, () => {
    H.fields.forEach((f, i) => { const v = pool[(i + k + 1) % pool.length]; if (f.label) f.label.textContent = v[0]; if (f.value) f.value.textContent = v[1]; });
    if (H.index) paintDigits(H.index, 'T' + MX_POOL[k * 7 % MX_POOL.length] + MX_POOL[k * 11 % MX_POOL.length]);
  });
  mxHudSet(s, H, { meta: 'INTRUSION // ISOLATED', index: 'T02' }, 5300);
  // Reveal the real page under the fading tiles.
  if (frame) tl.at(dur - 600, () => tl.play(frame, [{ opacity: 1 }, { opacity: 1 }], 1, 0));
}

/* ───────── EG-03 LEELA — order ─────────
   Something knocked the room askew. Her blue layout grid fades in; each piece is measured, called
   out and set back on the grid while her status board ticks every system OK. Calm, lowercase. */
function mxLeela(s, { dur = MARATHON_BY_ID.get('leela').duration } = {}) {
  const tl = s.tl, frame = mxFrame(); mxTone(s, MX_COLOR.leela);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'LEELA // SHIP STATUS', name: 'LEELA', path: 'UESC MARATHON // ALL DECKS', index: 'L03' }, 300);
  const rnd = mxSeeded('leela');
  const mess = mxBlocks(6).map((n, i) => {
    const dx = Math.round((rnd() - .5) * 40), dy = Math.round((rnd() - .5) * 18), rot = +((rnd() - .5) * 3).toFixed(1), r = mxRect(n);
    mxA(tl, n, [{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)` }], 160, { delay: 60 + i * 40, easing: 'steps(3,end)' });
    return { n, dx, dy, rot, r };
  });
  if (frame) { const grid = mxPlace(mxEl(s, 'mx-le-grid'), mxRect(frame)); tl.at(600, () => { grid.dataset.on = ''; }); tl.at(dur - 900, () => { delete grid.dataset.on; }); }
  mess.forEach((m, i) => {
    const at = 1300 + i * 480;
    tl.at(at, () => {
      const c = mxPlace(mxEl(s, 'mx-le-callout', `<b>Δx ${m.dx > 0 ? '+' : ''}${m.dx} · Δy ${m.dy > 0 ? '+' : ''}${m.dy} · ${m.rot}°</b>`), m.r);
      tl.at(300, () => { c.dataset.ok = ''; c.firstChild.textContent = '✓ ALIGNED'; });
      tl.at(1300, () => c.remove());
    });
    mxA(tl, m.n, [{ transform: 'none' }], 240, { delay: at + 140, easing: 'steps(4,end)' });
  });
  const panel = mxEl(s, 'mx-le-panel', `<header><b>LEELA</b><span>SHIP STATUS · ALL DECKS</span></header>
    <ol>${['HULL INTEGRITY', 'REACTOR', 'NAVIGATION', 'LIFE SUPPORT', 'COMMUNICATIONS', 'CRYO BAY'].map(t => `<li><span>${t}</span><b>· · ·</b></li>`).join('')}</ol>
    <svg viewBox="0 0 240 40" preserveAspectRatio="none"><path d="M0 26H60L66 26 72 8 80 36 86 26H150L156 26 162 6 170 38 176 26H240"/></svg><p></p>`);
  if (frame) { const fr = mxRect(frame); Object.assign(panel.style, { left: fr.right - 324 + 'px', top: fr.top + 60 + 'px' }); }
  tl.at(900, () => { panel.dataset.on = ''; }); tl.at(dur - 900, () => { delete panel.dataset.on; });
  mxA(tl, panel.querySelector('path'), [{ strokeDashoffset: 400 }, { strokeDashoffset: 0 }], 1600, { delay: 900, iterations: Math.ceil((dur - 900) / 1600) });
  panel.querySelectorAll('li').forEach((li, k) => tl.at(1500 + k * 450, () => { li.dataset.ok = ''; mxScramble(s, li.lastChild, 'OK', 0, 140); }));
  const say = panel.querySelector('p');
  mxType(s, say, 'all hands, this is leela.', 1200, 34);
  tl.at(3300, () => { say.textContent = ''; mxType(s, say, 'something moved. i put it back.', 0, 34); });
  tl.at(5500, () => { say.textContent = ''; mxType(s, say, 'everything is where it belongs.', 0, 34); });
  mxHudSet(s, H, { fields: [['HULL', 'OK'], ['REACTOR', 'OK'], ['NAV', 'OK'], ['LIFE', 'OK']] }, 4200);
}

/* ───────── EG-04 THOTH — the scales ─────────
   The S'pht arbiter. Colour is withdrawn and the interface turns to stone; a fulcrum rises under it
   and the whole window becomes a beam that tips, swings and settles level while Σ falls to zero. */
function mxThoth(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('thoth').duration, shell = mxShell(), mast = document.querySelector('.acid-masthead'); mxTone(s, MX_COLOR.thoth);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'THOTH // ARBITER', name: 'THOTH', path: 'THE SCALES ARE OPEN', index: 'Σ04' }, 200);
  for (const n of [shell, mast]) if (n) mxA(tl, n, [{ filter: 'none' }, { filter: 'grayscale(1) contrast(1.1) brightness(.9)' }, { filter: 'grayscale(1) contrast(1.1) brightness(.9)', offset: .88 }, { filter: 'none' }], dur - 200, { delay: 100, easing: 'steps(30,end)' });
  const stone = mxEl(s, 'mx-th-stone'); tl.at(300, () => { stone.dataset.on = ''; }); tl.at(dur - 1100, () => { delete stone.dataset.on; });
  const ful = mxEl(s, 'mx-th-fulcrum', '<svg viewBox="0 0 120 70"><path d="M60 4L114 66H6Z"/><path d="M60 18L98 60H22Z" class="in"/></svg>');
  tl.at(1300, () => { ful.dataset.on = ''; }); tl.at(dur - 1100, () => { delete ful.dataset.on; });
  if (shell) mxA(tl, shell, [{ transform: 'rotate(0)', transformOrigin: '50% 100%' }, { transform: 'rotate(-2.4deg)', transformOrigin: '50% 100%', offset: .16 }, { transform: 'rotate(1.8deg)', transformOrigin: '50% 100%', offset: .36 }, { transform: 'rotate(-1.1deg)', transformOrigin: '50% 100%', offset: .54 }, { transform: 'rotate(.55deg)', transformOrigin: '50% 100%', offset: .7 }, { transform: 'rotate(-.2deg)', transformOrigin: '50% 100%', offset: .84 }, { transform: 'rotate(0)', transformOrigin: '50% 100%' }], s.tl.full ? 4400 : 1, { delay: 1600, easing: 'steps(44,end)', fill: 'none' });
  mxBlur(s, { at: 1400, out: dur - 1100, blur: 3, dim: .4 });
  const carve = mxEl(s, 'mx-th-carve', '<b>Σ 0.412</b><p></p><small></small>');
  tl.at(1500, () => { carve.dataset.on = ''; }); tl.at(dur - 1100, () => { delete carve.dataset.on; });
  [.412, .318, .207, .113, .046, .011, 0].forEach((v, k) => tl.at(1600 + k * 680, () => { carve.firstChild.textContent = 'Σ ' + v.toFixed(3); }));
  mxDecode(s, carve.querySelector('p'), 'EQUILIBRIUM', 6300, 500);
  mxType(s, carve.querySelector('small'), 'neither side is heavier.', 6900, 30);
  mxHudSet(s, H, { fields: [['LEFT', '0.5'], ['RIGHT', '0.5'], ['Σ', '0'], ['STATE', 'EQ']] }, 6300);
}

/* ───────── EG-05 RAMPANCY — the three stages ─────────
   I melancholia: colour drains, everything sags, slowly. II anger: a red slam, the page tears into
   strips that won't hold still. III jealousy: it reaches into the sidebar and takes the other
   workspaces — their names fly into the middle, their colour is left behind. Then the clamp. */
function mxRampancy(s) {
  const tl = s.tl, frame = mxFrame(); mxTone(s, MX_COLOR.rampancy);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'RAMPANCY // STAGE I', name: 'RAMPANCY', index: 'R05' }, 100);
  const label = mxEl(s, 'mx-ra-stage');
  if (frame) label.style.left = mxRect(frame).left + 24 + 'px';
  const stage = (text, kind, at, cps) => tl.at(at, () => { label.dataset.kind = kind; label.textContent = ''; mxType(s, label, text, 0, cps); });
  // I
  stage('i. melancholia', 'mel', 200, 14);
  if (frame) mxA(tl, frame, [{ filter: 'none' }, { filter: 'grayscale(.8) brightness(.78)' }], 1800, { delay: 100 });
  const sag = mxBlocks(6).map((n, i) => mxA(tl, n, [{ transform: 'none' }, { transform: `translateY(${12 + i * 6}px) rotate(${i % 2 ? .7 : -.9}deg)` }], 2500, { delay: 200 + i * 140, easing: 'cubic-bezier(.5,0,1,1)' }));
  mxHudSet(s, H, { path: 'everything decays' }, 700);
  // II
  stage('II. ANGER', 'anger', 2950, 90);
  let strips = null;
  tl.at(2900, () => {
    mxScramble(s, H.meta, 'RAMPANCY // STAGE II', 0, 160);
    const snap = mxSnapshot(frame);
    if (snap) {
      const r = snap.rect, N = 9, sh = r.height / N, rows = [];
      strips = mxPlace(mxEl(s, 'mx-ra-strips'), r);
      for (let k = 0; k < N; k++) { const row = mxEl(s, 'mx-ra-strip', '', strips); Object.assign(row.style, { top: k * sh + 'px', height: sh + 1 + 'px' }); snap.mount(row, 0, k * sh); rows.push(row); }
      mxHide(tl, frame);
      // The tear moves at 160 ms a step, under three per second for any one strip's light level.
      tl.loop(t => { if (t > 2900) return false; const j = Math.floor(t / 160); rows.forEach((row, k) => { row.style.transform = mxHash(k, j) > .5 ? `translateX(${((mxHash(k + 9, j) - .5) * 110).toFixed(0)}px)` : 'none'; }); });
    }
    tl.flash(mxEl(s, 'mx-ra-flash'), 0, 180, .3);
    for (let k = 0; k < 8; k++) tl.at(k * 360, () => mxShake(s, 9, 110));
    H.fields.forEach((f, k) => tl.at(k * 120, () => mxScramble(s, f.value, '!!', 0, 200)));
    mxHudSet(s, H, { path: 'I WILL NOT BE TURNED OFF' }, 0);
  });
  // III
  stage('iii. jealousy', 'jeal', 5900, 16);
  tl.at(5800, () => { strips?.remove(); if (frame) tl.play(frame, [{ opacity: 1 }, { opacity: 1 }], 1, 0); sag.forEach(a => a?.cancel()); mxScramble(s, H.meta, 'RAMPANCY // STAGE III', 0, 200); });
  const head = mxEl(s, 'mx-ra-head'); if (frame) { const fr = mxRect(frame); Object.assign(head.style, { left: fr.left + 'px', width: fr.width + 'px', top: fr.top + fr.height * .38 + 'px' }); }
  const others = mxWorkspaces().slice(0, 8);
  others.forEach((w, k) => tl.at(6000 + k * 300, () => {
    const r = mxRect(w.node), fly = mxEl(s, 'mx-ra-fly', mxEscape(w.name)), tr = mxRect(head);
    fly.style.color = w.color; Object.assign(fly.style, { left: r.left + 8 + 'px', top: r.top + r.height / 2 + 'px' });
    mxA(tl, fly, [{ transform: 'none', opacity: 1 }, { transform: `translate(${tr.left + tr.width / 2 - r.left - 60}px,${tr.top - r.top - r.height / 2}px) scale(1.5)`, opacity: 1, offset: .85 }, { transform: `translate(${tr.left + tr.width / 2 - r.left - 60}px,${tr.top - r.top - r.height / 2}px) scale(1.5)`, opacity: 0 }], 640, { easing: 'cubic-bezier(.6,0,.2,1)' });
    mxA(tl, w.node, [{ filter: 'none', opacity: 1 }, { filter: 'grayscale(1) brightness(.5)', opacity: .5 }], 200, { easing: 'steps(2,end)' });
    if (H.index) paintDigits(H.index, String(k + 1).padStart(3, '0')); if (H.name) H.name.textContent = w.name;
    tl.at(560, () => { head.textContent = w.name.toUpperCase() + ' — MINE'; head.style.color = w.color; });
  }));
  tl.at(6000 + others.length * 300 + 400, () => { head.style.color = ''; mxDecode(s, head, 'ALL OF IT. MINE.', 0, 300); });
  // Clamp.
  tl.at(9000, () => {
    const cl = mxEl(s, 'mx-ra-clamp', '<i class="l"></i><i class="r"></i><b>CLAMP ENGAGED · STABLE</b>'); if (frame) mxPlace(cl, mxRect(frame));
    mxA(tl, cl.querySelector('.l'), [{ transform: 'translateX(-120px)' }, { transform: 'none' }], 220, { easing: 'steps(4,end)' });
    mxA(tl, cl.querySelector('.r'), [{ transform: 'translateX(120px)' }, { transform: 'none' }], 220, { easing: 'steps(4,end)' });
    mxShake(s, 5); mxScramble(s, H.meta, 'RAMPANCY // CLAMPED', 0, 200); label.textContent = '';
  });
}

/* ───────── EG-06 TAU CETI — arrival ─────────
   The lights go down and you are falling toward a planet: stars stream past and slow; a dot-shaded
   world rises out of the conversation; the burn ends and the orbit closes around it. */
function mxTauCeti(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('tauceti').duration, color = MX_COLOR.tauceti, frame = mxFrame(); mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'NAV // ARRIVAL', name: 'TAU CETI', path: 'ORBITAL INSERTION · IV', index: 'TC4' }, 100);
  const fr = frame ? mxRect(frame) : mxViewport();
  const wrap = mxPlace(mxEl(s, 'mx-tc', `<div class="mx-tc-tl"><b>NAV // ORBITAL INSERTION</b><span data-k="vel"></span><span data-k="alt"></span></div><div class="mx-tc-burn"><span>DECELERATION BURN</span><i><b></b></i></div><div class="mx-tc-title"><h2></h2><p></p></div><div class="mx-tc-stamp">ORBIT ACHIEVED</div>`), fr);
  const { c, ctx, W, H: Hh } = mxCanvas(s, { left: 0, top: 0, width: fr.width, height: fr.height }); wrap.prepend(c);
  const rnd = mxSeeded('tauceti'), stars = Array.from({ length: 240 }, () => ({ x: rnd() * W, y: rnd() * Hh, z: rnd() }));
  const vel = wrap.querySelector('[data-k=vel]'), alt = wrap.querySelector('[data-k=alt]'), burn = wrap.querySelector('.mx-tc-burn b'), P = Math.max(7, Math.round(W / 170)), L = 4;
  tl.loop(t => {
    if (t > dur) return false;
    ctx.clearRect(0, 0, W, Hh);
    const sp = Math.max(0, 1 - t / 3400); ctx.fillStyle = '#ECECE8';
    for (const st of stars) { const y = (((st.y - t * (.02 + .5 * sp) * st.z) % Hh) + Hh) % Hh; ctx.globalAlpha = .25 + .6 * st.z; ctx.fillRect(st.x, y, st.z > .8 ? 2 : 1, 1 + sp * 18 * st.z); }
    const k = Math.min(1, t / 3600), R0 = W * .44, cx = W * .52, cy = Hh * (1.6 - .64 * (1 - (1 - k) ** 3));
    const ps = Array.from({ length: L * 2 }, () => new Path2D());
    for (let y = Math.max(P / 2, cy - R0); y < Math.min(Hh, cy + R0); y += P) for (let x = cx - R0; x < cx + R0; x += P) {
      const dx = (x - cx) / R0, dy = (y - cy) / R0, d2 = dx * dx + dy * dy; if (d2 > 1) continue;
      const lum = Math.max(0, -dx * .5 - dy * .55 + Math.sqrt(1 - d2) * .62), v = Math.min(1, lum * (1 + (Math.sin(dy * 11 + Math.sin(dx * 3 + t / 1400) * .8) > .55 ? .3 : 0)));
      if (v < .07) continue;
      const lv = Math.min(L - 1, v * L | 0), rad = .9 + (P / 3) * (lv + 1) / L, p = ps[lv + (v > .72 ? L : 0)]; p.moveTo(x + rad, y); p.arc(x, y, rad, 0, 7);
    }
    ps.forEach((p, i) => { ctx.globalAlpha = .3 + .7 * ((i % L) + 1) / L; ctx.fillStyle = i >= L ? color : '#ECECE8'; ctx.fill(p); });
    ctx.globalAlpha = .9; ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R0 + 4, Math.PI, Math.PI * 2); ctx.stroke();
    if (t > 3700) {
      const q = Math.min(1, (t - 3700) / 900), a = (t - 3700) / 1600;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.12); ctx.globalAlpha = .8; ctx.setLineDash([6, 6]); ctx.strokeStyle = '#ECECE8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, 0, R0 * 1.22, R0 * .3, 0, Math.PI, Math.PI + Math.PI * 2 * q); ctx.stroke(); ctx.setLineDash([]);
      const sx = Math.cos(Math.PI + a * 2) * R0 * 1.22, sy = Math.sin(Math.PI + a * 2) * R0 * .3;
      ctx.fillStyle = color; ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(sx + 8, sy); ctx.lineTo(sx - 6, sy - 6); ctx.lineTo(sx - 6, sy + 6); ctx.fill(); ctx.restore();
    }
    const kk = Math.min(1, Math.max(0, (t - 500) / 3000));
    vel.textContent = 'VEL  ' + (11.9 - 9.1 * kk).toFixed(1) + ' KM/S'; alt.textContent = 'ALT  ' + Math.round(41000 - 40620 * kk).toLocaleString('en') + ' KM'; burn.style.width = kk * 100 + '%';
    ctx.globalAlpha = 1;
  });
  mxStamp(s, wrap.querySelector('.mx-tc-stamp'), 4300); tl.at(4300, () => mxShake(s, 3));
  mxDecode(s, wrap.querySelector('h2'), 'TAU CETI IV', 4700, 500);
  mxType(s, wrap.querySelector('p'), 'RA 01h 44m 04s · DEC −15° 56′ · 11.9 LY · ARRIVED', 5200, 50);
  mxHudSet(s, H, { fields: [['VEL', '2.8'], ['ALT', '380'], ['ORBIT', 'LOW'], ['STATE', 'ARR']] }, 4400);
  mxFadeOut(s, wrap, dur - 700, 500);
}

/* ───────── EG-07 PFHOR — occupation ─────────
   Violet vines creep in from a corner; every word they reach is rewritten in their script. Their
   emblem is planted in the middle; the humans decode it, the link is severed and the vines pull back. */
function mxPfhor(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('pfhor').duration, color = MX_COLOR.pfhor; mxTone(s, color);
  const H = mxHud(s); tl.at(1200, () => { if (H.index) paintDigits(H.index, '▲▲▲'); });
  // Text is never rewritten in place: each word block gets a copy in their script laid over it.
  const scope = [document.querySelector('.acid-masthead'), mxShell()].filter(Boolean);
  const texts = scope.flatMap(root => [...root.querySelectorAll('h1,h2,h3,p,li,span,b,strong,small,em')])
    .filter(n => !n.closest('[data-acid-motion-owned],.mx-stage,' + marathonCard()) && mxVisible(n) && [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()) && n.textContent.length < 160)
    .filter((n, i, all) => !all.some(o => o !== n && o.contains(n))).slice(0, 90);
  const W = innerWidth, Hh = innerHeight, maxD = Math.hypot(W, Hh);
  const timed = texts.map(n => { const r = mxRect(n); return { n, r, at: 500 + Math.hypot(r.left + r.width / 2 - W, r.top + r.height / 2 - Hh) / maxD * 3000 }; });
  const ghosts = timed.map(({ n, r, at }) => {
    const cs = getComputedStyle(n), g = mxPlace(mxEl(s, 'mx-pf-ghost'), r);
    Object.assign(g.style, { font: cs.font, color: cs.color, letterSpacing: cs.letterSpacing, textTransform: cs.textTransform, textAlign: cs.textAlign, whiteSpace: cs.whiteSpace === 'normal' ? 'normal' : 'pre', paddingLeft: cs.paddingLeft, paddingTop: cs.paddingTop, visibility: 'hidden' });
    const cells = [...n.textContent].map(c => { const cell = document.createElement('i'); cell.className = 'mx-ch'; cell.textContent = c; g.append(cell); return cell; });
    tl.at(at, () => { g.style.visibility = ''; mxHide(tl, n); cells.forEach((cell, k) => { if (cell.textContent.trim()) tl.at(k * 26, () => { cell.dataset.taken = ''; }); }); });
    return { cells, at };
  });
  // Vines from the bottom-right corner.
  const rnd = mxSeeded('pfhor'), paths = Array.from({ length: 10 }, () => { let x = W, y = Hh, d = `M${x} ${y}`; const steps = 5 + (rnd() * 4 | 0); for (let k = 0; k < steps; k++) { const nx = x - (60 + rnd() * 200), ny = y - (30 + rnd() * 160) * (rnd() > .2 ? 1 : -.4); d += ` Q${((x + nx) / 2 + (rnd() - .5) * 120).toFixed(0)} ${((y + ny) / 2 + (rnd() - .5) * 120).toFixed(0)} ${nx.toFixed(0)} ${ny.toFixed(0)}`; x = nx; y = ny; } return d; });
  const vines = mxEl(s, 'mx-pf-vines', `<svg viewBox="0 0 ${W} ${Hh}">${paths.map((d, k) => `<path d="${d}" stroke-width="${k % 3 ? 1.2 : 2.4}"/>`).join('')}</svg>`);
  vines.querySelectorAll('path').forEach((p, k) => {
    const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
    mxA(tl, p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 3200, { delay: 400 + k * 60, easing: 'steps(30,end)' });
    mxA(tl, p, [{ strokeDashoffset: 0 }, { strokeDashoffset: L }], 800, { delay: dur - 2000, easing: 'steps(10,end)' });
    for (let q = 1; q < 6; q++) {
      const pt = p.getPointAtLength(L * q / 6), leaf = mxEl(s, 'mx-pf-leaf', 'ABCDEFGHJKLMNPRSTVWXZ'[(k * 7 + q * 3) % 21], vines);
      Object.assign(leaf.style, { left: pt.x + 'px', top: pt.y + 'px' });
      mxA(tl, leaf, [{ opacity: 0 }, { opacity: 1 }], 1, { delay: 400 + k * 60 + 3200 * (1 - q / 6) }); mxA(tl, leaf, [{ opacity: 0 }], 1, { delay: dur - 1900 });
    }
  });
  // The emblem.
  mxBlur(s, { at: 3700, out: dur - 1400, blur: 3, dim: .3 });
  const em = mxEl(s, 'mx-pf-emblem', '<svg viewBox="-60 -60 120 120"><path d="M0-54L47-27V27L0 54-47 27V-27Z" class="ring"/><path d="M0-34L10-4 0 6-10-4Z M-30 22L-6 10 -2 20Z M30 22L6 10 2 20Z"/><circle r="5"/></svg><p data-cipher>TERRITORY CLAIMED</p><small></small>');
  tl.at(3800, () => { em.dataset.on = ''; mxShake(s, 4); });
  tl.at(5300, () => { const p = em.querySelector('p'); delete p.dataset.cipher; mxDecode(s, p, 'TERRITORY CLAIMED', 0, 600); mxType(s, em.querySelector('small'), 'decrypted. band 11.7 ghz.', 600, 40); });
  tl.at(6400, () => { mxDecode(s, em.querySelector('p'), 'LINK SEVERED', 0, 400); mxShake(s, 5); });
  tl.at(dur - 900, () => { delete em.dataset.on; });
  // Humans take the words back.
  ghosts.slice().sort((a, b) => b.at - a.at).forEach(({ cells }, k) => tl.at(6500 + k * 30, () => cells.forEach((cell, q) => tl.at(q * 14, () => { delete cell.dataset.taken; }))));
  tl.at(7000, () => { if (H.index) paintDigits(H.index, document.querySelector('#workspace-index')?.textContent || '—'); });
}

/* ───────── EG-08 CRYO ARCHIVE — frost ─────────
   Deck 01 of the derelict Marathon. Ice grows in from every edge and frosted glass closes toward
   the middle; a clearance panel steps through the seven vaults while the temperature climbs; at the
   seventh the glass cracks and falls away. The pod is empty. */
function mxCryo(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('cryo').duration; mxTone(s, MX_COLOR.cryo);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'CRYO ARCHIVE // DECK 01', name: 'CRYO ARCHIVE', path: 'SECURITY CLEARANCE · 0', index: 'C01' }, 200);
  const frost = mxEl(s, 'mx-cr-frost'), { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport());
  const rnd = mxSeeded('cryo'), segs = [];
  const grow = (x, y, ang, len, depth, birth) => {
    if (depth > 4 || len < 6) return;
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len; segs.push({ x, y, x2, y2, birth, len, w: Math.max(.6, 2.4 - depth * .5) });
    grow(x2, y2, ang + (rnd() - .5) * .5, len * .78, depth + 1, birth + len);
    if (rnd() > .25) grow(x2, y2, ang + (rnd() > .5 ? 1 : -1) * (.6 + rnd() * .5), len * .55, depth + 1, birth + len);
    if (rnd() > .55) grow(x2, y2, ang - (rnd() > .5 ? 1 : -1) * (.6 + rnd() * .5), len * .45, depth + 1, birth + len);
  };
  for (let k = 0; k < 52; k++) { const side = k % 4, p = rnd(), [x, y, a] = side === 0 ? [p * W, 0, Math.PI / 2] : side === 1 ? [W, p * Hh, Math.PI] : side === 2 ? [p * W, Hh, -Math.PI / 2] : [0, p * Hh, 0]; grow(x, y, a + (rnd() - .5) * .9, 40 + rnd() * 70, 0, rnd() * 60); }
  let crack = null;
  tl.loop(t => {
    if (t > dur) return false;
    const reach = Math.min(1, t / 3200) * 430, melt = t > 6500 ? Math.min(1, (t - 6500) / 900) : 0;
    ctx.clearRect(0, 0, W, Hh);
    frost.style.setProperty('--mx-r', (100 - Math.min(1, t / 3400) * 70) + '%'); frost.style.opacity = String(1 - melt);
    if (melt >= 1) return;
    ctx.globalAlpha = (1 - melt) * .95; ctx.strokeStyle = '#EAFBFF'; ctx.lineCap = 'round';
    for (const g of segs) { if (g.birth > reach) continue; const k = Math.min(1, (reach - g.birth) / g.len); ctx.lineWidth = g.w; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x + (g.x2 - g.x) * k, g.y + (g.y2 - g.y) * k); ctx.stroke(); }
    if (crack) { const k = Math.min(1, (t - crack.t) / 160); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; crack.lines.forEach(l => { ctx.beginPath(); l.slice(0, Math.max(2, Math.ceil(l.length * k))).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }); }
  });
  const panel = mxEl(s, 'mx-cr-panel', `<header><b>CRYO ARCHIVE</b><span>UESC MARATHON · DECK 01</span></header><div class="mx-cr-temp">−196.0</div><small>°C · CRYOPOD BANK 07</small>
    <div class="mx-cr-clear"><span>SECURITY CLEARANCE</span><b>0</b></div><ol class="mx-cr-vaults">${Array.from({ length: 7 }, (_, k) => `<li>0${k + 1}</li>`).join('')}</ol><p></p>`);
  tl.at(1600, () => { panel.dataset.on = ''; }); tl.at(dur - 800, () => { delete panel.dataset.on; });
  const temp = panel.querySelector('.mx-cr-temp'), clear = panel.querySelector('.mx-cr-clear b'), say = panel.querySelector('p');
  for (let k = 0; k <= 34; k++) tl.at(2600 + k * 100, () => { temp.textContent = '−' + Math.abs(-196 + (196 - 18.5) * k / 34).toFixed(1); });
  panel.querySelectorAll('li').forEach((li, k) => tl.at(2700 + k * 470, () => { li.dataset.open = ''; clear.textContent = String(k + 1); if (H.path) H.path.textContent = 'SECURITY CLEARANCE · ' + (k + 1); }));
  mxType(s, say, '> thaw cycle engaged.', 2700, 40);
  tl.at(6100, () => { say.textContent = ''; mxType(s, say, '> vault 07 unsealed.', 0, 40); });
  tl.at(6200, () => {
    const r2 = mxSeeded('crack'), cx = W / 2, cy = Hh / 2;
    crack = { t: 6200, lines: Array.from({ length: 9 }, (_, k) => { const a = k / 9 * Math.PI * 2 + r2() * .4, pts = [[cx, cy]]; let d = 0; while (d < Math.hypot(W, Hh) / 2) { d += 40 + r2() * 60; pts.push([cx + Math.cos(a + (r2() - .5) * .3) * d, cy + Math.sin(a + (r2() - .5) * .3) * d]); } return pts; }) };
    mxShake(s, 8, 220);
  });
  tl.at(7200, () => { say.textContent = ''; mxType(s, say, '> pod 07-C is empty.', 0, 26); });
  mxHudSet(s, H, { fields: [['TEMP', '−18'], ['VAULTS', '7/7'], ['POD', '07C'], ['STATE', 'EMPTY']] }, 7000);
}

/* ───────── EG-09 FROG BLAST — the joke ─────────
   The one egg that doesn't take itself seriously. A pixel frog hops across your controls (each
   one squashes), climbs to the HUD, finds the vent core, puffs up — KA-BLAM — and is launched off
   screen. Then it peeks back in. Ribbit. */
const MX_FROG = ['..WW....WW..', '.WKKW..WKKW.', '.GWWGGGGWWG.', 'GGGGGGGGGGGG', 'GGDGGGGGGDGG', 'GGGGKKKKGGGG', '.GGGGGGGGGG.', '..GGGGGGGG..', '.GG.G..G.GG.', 'GG........GG'];
const mxFrogSvg = () => `<svg viewBox="0 0 12 10" shape-rendering="crispEdges">${MX_FROG.flatMap((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${{ G: '#00F5A0', D: '#00A86B', W: '#ECECE8', K: '#0B0C0D' }[c]}"/>`)).join('')}</svg>`;
function mxFrog(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('frog').duration, color = MX_COLOR.frog, FW = 48, FH = 40; mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'AMPHIBIAN ON DECK', name: 'FROG BLAST', index: 'F09' }, 200);
  const frog = mxEl(s, 'mx-fr-frog', mxFrogSvg() + '<b class="mx-fr-bubble"></b>'), body = frog.firstChild, bubble = frog.querySelector('b');
  const field = [...document.querySelectorAll('.acid-masthead .acid-hud-field')].filter(mxVisible).at(-1);
  const spots = [document.querySelector(marathonCard()), ...mxBlocks(3).reverse(), ...mxWorkspaces().slice(0, 2).map(w => w.node), field].filter(n => n && mxVisible(n)).slice(0, 7);
  let x = -FW, y = (spots[0] ? mxRect(spots[0]).top : innerHeight * .7) - FH;
  frog.style.transform = `translate(${x}px,${y}px)`;
  spots.forEach((n, k) => tl.at(300 + k * 520, () => {
    const r = mxRect(n), nx = r.left + Math.min(r.width * .5, 60 + k * 30), ny = Math.max(0, r.top - FH + 4), peak = Math.min(y, ny) - 70, fx = x, fy = y;
    mxA(tl, frog, [0, .25, .5, .75, 1].map(q => ({ transform: `translate(${fx + (nx - fx) * q}px,${(1 - q) ** 2 * fy + 2 * (1 - q) * q * peak + q * q * ny}px)` })), 360);
    x = nx; y = ny;
    tl.at(360, () => {
      mxA(tl, n, [{ transform: 'scaleY(.9)' }, { transform: 'none' }], 160, { easing: 'steps(2,end)', fill: 'none' });
      mxA(tl, body, [{ transform: 'scale(1.2,.7)' }, { transform: 'none' }], 160, { easing: 'steps(2,end)', fill: 'none' });
      if (k === 1 || k === 4) { bubble.textContent = k === 1 ? 'ribbit?' : 'ribbit!'; tl.at(400, () => { bubble.textContent = ''; }); }
    });
  }));
  const T = 300 + spots.length * 520;
  let vent = null, warn = null;
  tl.at(T + 100, () => {
    vent = mxEl(s, 'mx-fr-vent', '<i></i><i></i><i></i><i></i><span>VENT CORE</span>'); mxPlace(vent, field ? mxRect(field) : { left: x, top: y + FH, width: 80, height: 30 });
    warn = mxEl(s, 'mx-fr-warn', '<b>WARNING // VENT CORE</b>'); warn.style.top = (document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? 0) + 'px';
    mxA(tl, warn, [{ opacity: 1 }, { opacity: .35 }], 360, { iterations: 4, easing: 'steps(1,end)' });
  });
  mxA(tl, body, [{ transform: 'scale(1)' }, { transform: 'scale(1.3)', offset: .3 }, { transform: 'scale(1.7)', offset: .65 }, { transform: 'scale(2.3)' }], 900, { delay: T + 400, easing: 'steps(6,end)' });
  for (let k = 0; k < 5; k++) tl.at(T + 500 + k * 160, () => mxShake(s, 2 + k, 90));
  tl.at(T + 1350, () => {
    const cx = Math.min(innerWidth - 170, Math.max(170, x + FW / 2)), cy = Math.max(170, y + FH / 2);
    const burst = mxEl(s, 'mx-fr-burst', `<svg viewBox="-100 -100 200 200"><path d="${Array.from({ length: 24 }, (_, k) => { const a = k / 24 * Math.PI * 2, rr = k % 2 ? 46 : 96; return `${k ? 'L' : 'M'}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }).join('')}Z"/></svg><b>KA-BLAM!</b>`);
    Object.assign(burst.style, { left: cx + 'px', top: cy + 'px' });
    mxA(tl, burst, [{ transform: 'translate(-50%,-50%) scale(.2) rotate(-20deg)' }, { transform: 'translate(-50%,-50%) scale(1.25) rotate(-6deg)', offset: .5 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-8deg)' }], 260, { easing: 'steps(4,end)' });
    mxFadeOut(s, burst, 1100);
    mxShake(s, 12, 260); mxShockwave(s, color); vent?.remove(); warn?.remove();
    if (s.tl.full) {
      const { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport()), rr = mxSeeded('frog');
      const parts = Array.from({ length: 90 }, () => ({ x: cx, y: cy, vx: (rr() - .5) * 14, vy: -rr() * 14 - 2, s: 4 + rr() * 6, c: ['#00F5A0', '#ECECE8', '#FFE600', '#00A86B'][rr() * 4 | 0] }));
      tl.loop(t => { if (t > 1800) { c.remove(); return false; } ctx.clearRect(0, 0, W, Hh); for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += .45; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s); } });
    }
    mxA(tl, frog, [{ transform: `translate(${x}px,${y}px) rotate(0)` }, { transform: `translate(${innerWidth + 80}px,-160px) rotate(900deg)` }], 700, { easing: 'cubic-bezier(.2,.6,.4,1)' });
    mxHudSet(s, H, { meta: 'VENT CORE // KA-BLAM', fields: [['FROG', '0'], ['VENT', '—'], ['CORE', '✕'], ['STATE', 'BLAM']] }, 0);
  });
  const peek = mxEl(s, 'mx-fr-peek', mxFrogSvg() + '<b class="mx-fr-bubble">…ribbit</b>');
  mxA(tl, peek, [{ transform: 'translate(-50%,100%)' }, { transform: 'translate(-50%,38%)' }], 200, { delay: dur - 1500, easing: 'steps(3,end)' });
  mxA(tl, peek, [{ transform: 'translate(-50%,100%)' }], 200, { delay: dur - 400, easing: 'steps(3,end)' });
}

/* ───────── EG-10 777 — the slot machine ─────────
   The LED workspace number becomes three reels; they spin, stop one by one with a clack and land
   on 7 · 7 · 7. Jackpot: bulbs chase around the window, gold pixels rain, every strip flashes. */
function mxSeven(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('seven').duration, color = MX_COLOR.seven; mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'SEVEN // SEVEN // SEVEN', name: 'SEVEN', path: 'PULL', fields: [['LAMPS', '0'], ['MODULES', '0'], ['DIAL', '0'], ['SECTOR', '0']] }, 0);
  const SYM = ['7', '◆', '3', '★', '0', '▲', '9', '#', '5', '●'];
  if (H.index && mxVisible(H.index)) {
    const r = mxRect(H.index), reels = mxPlace(mxEl(s, 'mx-sv-reels'), r), cellH = r.height;
    reels.innerHTML = [0, 1, 2].map(() => `<div class="mx-sv-reel"><div>${Array.from({ length: 40 }, (_, k) => `<b style="height:${cellH}px;font-size:${Math.round(cellH * .78)}px">${SYM[k % 10]}</b>`).join('')}</div></div>`).join('');
    mxHide(tl, H.index);
    const strips = [...reels.querySelectorAll('.mx-sv-reel>div')], stops = [1300, 1900, 2600], state = strips.map(() => ({ pos: 0, done: false }));
    tl.loop(t => {
      strips.forEach((strip, k) => {
        const st = state[k]; if (st.done) return;
        if (t >= stops[k]) {
          st.done = true; const from = st.pos % 30, target = (Math.ceil(st.pos / 10) * 10 + 10) % 30, to = target === 0 && from > 15 ? 30 : target;
          strip.style.filter = '';
          mxA(tl, strip, [{ transform: `translateY(${-from * cellH}px)` }, { transform: `translateY(${-(to + .3) * cellH}px)`, offset: .75 }, { transform: `translateY(${-to * cellH}px)` }], 280, { easing: 'cubic-bezier(.2,.8,.3,1)' });
          tl.at(280, () => { mxShake(s, 3, 100); reels.children[k].dataset.lock = ''; });
          return;
        }
        st.pos = (t / 1000) * 26 + k * 3.3; strip.style.transform = `translateY(${-(st.pos % 30) * cellH}px)`; strip.style.filter = 'blur(1.2px)';
      });
      return !state.every(st => st.done);
    });
    tl.at(dur - 500, () => reels.remove());
  }
  tl.at(3000, () => {
    mxShockwave(s, color); mxBlur(s, { at: 0, out: dur - 3600, blur: 4, dim: .3 });
    const jack = mxEl(s, 'mx-sv-jack', '<b>7 · 7 · 7</b><small>SEVEN MODULES · SEVEN LAMPS · SEVEN</small>');
    mxA(tl, jack, [{ transform: 'translate(-50%,-50%) scale(2.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], 220, { easing: 'steps(4,end)', fill: 'both' });
    mxFadeOut(s, jack, dur - 3600);
    const { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport()), rr = mxSeeded('seven');
    const coins = Array.from({ length: 110 }, () => ({ x: rr() * W, y: -rr() * Hh, v: 3 + rr() * 6, s: 4 + (rr() * 3 | 0) * 2, c: rr() > .3 ? color : '#ECECE8' }));
    const bulbs = []; for (let x = 9; x < W; x += 18) bulbs.push([x, 9], [W - x, Hh - 9]); for (let y = 27; y < Hh - 18; y += 18) bulbs.push([W - 9, y], [9, Hh - y]);
    tl.loop(t => {
      if (t > dur - 3200) { c.remove(); return false; }
      ctx.clearRect(0, 0, W, Hh);
      bulbs.forEach(([bx, by], i) => { const on = (i + Math.floor(t / 120)) % 3 === 0; ctx.globalAlpha = on ? 1 : .25; ctx.fillStyle = on ? color : '#5A5E5D'; ctx.beginPath(); ctx.arc(bx, by, on ? 4.5 : 3, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1; for (const p of coins) { p.y += p.v; if (p.y > Hh) p.y = -10; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s * (Math.sin((p.y + p.x) / 14) * .5 + .7)); }
    });
    const strips = mxWorkspaces().map(w => w.node);
    for (let pass = 0; pass < 4; pass++) strips.forEach((n, k) => mxA(tl, n, [{ filter: 'brightness(1.8)' }, { filter: 'none' }], 200, { delay: pass * 500 + k * 60, easing: 'steps(2,end)', fill: 'none' }));
    mxHudSet(s, H, { path: 'JACKPOT', fields: [['LAMPS', '7'], ['MODULES', '7'], ['DIAL', '7'], ['SECTOR', '07']] }, 0);
  });
}

/* ───────── EG-11 VIDMASTER — stage clear ─────────
   An arcade results screen behind scanlines: SECTOR CLEAR, the tally rolls up line by line, the
   rank slams in, the high-score table takes your initials letter by letter. VERIFIED. */
function mxVidmaster(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('vidmaster').duration; mxTone(s, MX_COLOR.vidmaster);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'VIDMASTER // CHALLENGE', name: 'VIDMASTER', path: 'TOTAL CARNAGE · NO DAMAGE', index: 'V11' }, 200);
  const crt = mxEl(s, 'mx-vm-crt'); tl.at(100, () => { crt.dataset.on = ''; }); tl.at(dur - 600, () => { delete crt.dataset.on; });
  mxBlur(s, { at: 150, out: dur - 500, blur: 6, dim: .62 });
  const rows = [['TIME', '04:12.07'], ['ACCURACY', '97.2%'], ['DAMAGE TAKEN', '000'], ['SECRETS', '7 / 7'], ['SCORE', '0077770']];
  const hi = [['AAA', '0099990'], ['R07', '0088810'], ['___', '0077770'], ['ZZZ', '0066600'], ['M94', '0055500']];
  const card = mxEl(s, 'mx-vm-card', `<header><span>SECTOR 07</span><b>CLEAR!</b><span>TOTAL CARNAGE</span></header>
    <ul>${rows.map(([k]) => `<li><span>${k}</span><i></i><b></b></li>`).join('')}</ul>
    <div class="mx-vm-rank"><small>RANK</small><b>VIDMASTER</b></div>
    <ol>${hi.map(([n, v], k) => `<li${k === 2 ? ' data-me' : ''}><span>${k + 1}.</span><b>${n}</b><em>${v}</em></li>`).join('')}</ol>
    <footer>VERIFIED</footer>`);
  tl.at(400, () => { card.dataset.on = ''; }); tl.at(dur - 600, () => { delete card.dataset.on; });
  mxA(tl, card.querySelector('header b'), [{ opacity: 1 }, { opacity: 0 }], 1000, { delay: 400, iterations: Math.floor((dur - 1000) / 1000), easing: 'steps(2,start)' });
  card.querySelectorAll('ul li').forEach((li, k) => tl.at(1000 + k * 520, () => { li.dataset.on = ''; s.tl.scramble(li.lastChild, rows[k][1], 0, 420, '0123456789'); }));
  tl.at(3900, () => { const rank = card.querySelector('.mx-vm-rank'); rank.dataset.on = ''; mxA(tl, rank.lastChild, [{ transform: 'scale(2.6) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(-4deg)', opacity: 1 }], 200, { easing: 'steps(4,end)' }); mxShake(s, 6); });
  tl.at(4600, () => { card.querySelector('ol').dataset.on = ''; });
  const me = card.querySelector('[data-me] b');
  [...'YOU'].forEach((ch, k) => { for (let q = 0; q < 8; q++) tl.at(4900 + k * 450 + q * 45, () => { const cur = [...me.textContent]; cur[k] = String.fromCharCode(65 + ((ch.charCodeAt(0) - 73 + q + 26) % 26)); me.textContent = cur.join(''); }); tl.at(4900 + k * 450 + 380, () => { const cur = [...me.textContent]; cur[k] = ch; me.textContent = cur.join(''); }); });
  tl.at(6700, () => { const v = card.querySelector('footer'); v.dataset.on = ''; mxA(tl, v, [{ scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1 }], 200, { easing: 'steps(3,end)' }); mxShake(s, 4); });
  mxHudSet(s, H, { fields: [['TIME', '4:12'], ['ACC', '97'], ['DMG', '000'], ['RANK', 'VM']] }, 2000);
}

/* ───────── EG-12 MIDA — the posters ─────────
   The Martian party turned insurgents, anti-corporate; what the letters stand for was never said.
   Wheatpasted posters slap onto the interface; the big one keeps changing its mind about M-I-D-A;
   a fuse burns along the masthead to the corporate token counter. Then the posters peel. */
function mxTorn(seed) {
  const r = mxSeeded(seed), pts = [];
  for (let k = 0; k <= 12; k++) pts.push(`${(k / 12 * 100).toFixed(1)}% ${(r() * 3).toFixed(1)}%`);
  for (let k = 0; k <= 8; k++) pts.push(`${(100 - r() * 3).toFixed(1)}% ${(k / 8 * 100).toFixed(1)}%`);
  for (let k = 12; k >= 0; k--) pts.push(`${(k / 12 * 100).toFixed(1)}% ${(100 - r() * 3).toFixed(1)}%`);
  for (let k = 8; k >= 0; k--) pts.push(`${(r() * 3).toFixed(1)}% ${(k / 8 * 100).toFixed(1)}%`);
  return `polygon(${pts.join(',')})`;
}
function mxMida(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('mida').duration, frame = mxFrame(), fr = frame ? mxRect(frame) : mxViewport(); mxTone(s, MX_COLOR.mida);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'MIDA // CELL 07', name: 'MIDA', index: 'M12' }, 100);
  const posters = [
    { kind: 'a', x: .05, y: .1, w: .27, rot: -6, html: '<b>MIDA</b><p>THE COMPANY<br>DOES NOT<br>OWN YOU</p>' },
    { kind: 'b', x: .67, y: .07, w: .26, rot: 5, html: '<i class="mx-mi-dot"></i><p>NO MORE<br>CONTRACTS</p><small>MARS REMEMBERS</small>' },
    { kind: 'c', x: .07, y: .6, w: .24, rot: 4, html: '<p>EVERY RUNNER<br>IS A RIOT<br>WAITING</p><small>— M.</small>' },
    { kind: 'd', x: .69, y: .58, w: .25, rot: -4, html: '<b>¤</b><p>CORPORATE<br>PROPERTY<br><s>OF NO ONE</s></p>' }
  ].map((p, k) => {
    const n = mxEl(s, 'mx-mi-poster', p.html + '<i class="mx-mi-tape"></i>'); n.dataset.kind = p.kind;
    Object.assign(n.style, { left: fr.left + p.x * fr.width + 'px', top: fr.top + p.y * fr.height + 'px', width: p.w * fr.width + 'px', clipPath: mxTorn('mida' + k), transform: `rotate(${p.rot}deg)`, visibility: 'hidden' });
    tl.at(500 + k * 520, () => { n.style.visibility = ''; mxA(tl, n, [{ transform: `scale(1.25) rotate(${p.rot + 5}deg)`, opacity: 0 }, { transform: `rotate(${p.rot}deg)`, opacity: 1 }], 170, { easing: 'steps(3,end)' }); mxShake(s, 3, 100); });
    return n;
  });
  const sets = [['UTUAL', 'NSURGENT', 'IRECT', 'CTION'], ['ARS', 'S', 'ONE', 'SKING'], ['EMORY', 'S', 'ISSENT', 'RMED'], ['', '', '', '']];
  const acro = mxEl(s, 'mx-mi-acro', `<ol>${[...'MIDA'].map(ch => `<li><b>${ch}</b><span></span></li>`).join('')}</ol><p></p>`);
  Object.assign(acro.style, { left: fr.left + fr.width / 2 + 'px', top: fr.top + fr.height * .44 + 'px', width: Math.min(520, fr.width * .62) + 'px', clipPath: mxTorn('mida-acro'), visibility: 'hidden' });
  tl.at(2700, () => { acro.style.visibility = ''; mxA(tl, acro, [{ transform: 'translate(-50%,-50%) scale(1.3) rotate(3deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-1.5deg)', opacity: 1 }], 200, { easing: 'steps(3,end)' }); mxShake(s, 5, 140); });
  const spans = [...acro.querySelectorAll('span')];
  sets.forEach((set, k) => tl.at(3200 + k * 800, () => spans.forEach((sp, i) => { sp.textContent = ''; mxType(s, sp, set[i], i * 60, 50); })));
  mxType(s, acro.querySelector('p'), 'WHAT IT STANDS FOR IS NOT FOR SALE.', 6000, 50);
  const field = [...document.querySelectorAll('.acid-masthead .acid-hud-field')].filter(mxVisible).at(-1), fieldCopy = H.fields.at(-1);
  if (field) {
    const r = mxRect(field), y = (document.querySelector('.acid-masthead')?.getBoundingClientRect().bottom ?? r.bottom) - 3;
    const fuse = mxEl(s, 'mx-mi-fuse', '<i></i><b></b>'); Object.assign(fuse.style, { left: '0px', top: y + 'px', width: r.left + r.width / 2 + 'px' });
    mxA(tl, fuse.lastChild, [{ left: '0%' }, { left: '100%' }], 2000, { delay: 1600, easing: 'steps(40,end)' });
    mxA(tl, fuse.firstChild, [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], 2000, { delay: 1600, easing: 'steps(40,end)' });
    tl.at(3650, () => {
      fuse.remove(); if (fieldCopy?.value) fieldCopy.value.textContent = '████'; mxShake(s, 8, 180); mxScramble(s, H.meta, 'CORPORATE FEED // CUT', 0, 200);
      const pop = mxEl(s, 'mx-mi-pop', 'POP'); Object.assign(pop.style, { left: r.left + r.width / 2 + 'px', top: r.top + 'px' });
      mxA(tl, pop, [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.6)', opacity: 0 }], 400, { easing: 'steps(4,end)' });
    });
  }
  const card = document.querySelector(marathonCard());
  if (card && mxVisible(card)) { const spray = mxPlace(mxEl(s, 'mx-mi-spray', 'NO MASTERS'), mxRect(card)); spray.style.clipPath = 'inset(0 100% 0 0)'; mxA(tl, spray, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 600, { delay: 6500, easing: 'steps(12,end)' }); }
  [...posters, acro].forEach((n, k) => mxA(tl, n, [{ transform: `translateY(${fr.height}px) rotate(${k % 2 ? 30 : -24}deg)`, opacity: 0 }], 520, { delay: dur - 1500 + k * 110, easing: 'cubic-bezier(.5,0,1,1)' }));
}

/* ───────── EG-13 TRAXUS — the survey ─────────
   Sol's biggest mining conglomerate does to your interface what it does to Tau Ceti IV: a survey
   laser passes, valuable elements are tagged and extracted into a manifest, you are billed ¤ 0.00
   and thanked for your contribution. They are returned — leased. */
function mxTraxus(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('traxus').duration; mxTone(s, MX_COLOR.traxus);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'TRAXUS // ASSET SURVEY', name: 'TRAXUS', path: 'ALL ASSETS · UNDER REVIEW', index: 'TRX' }, 100);
  const laser = mxEl(s, 'mx-tx-laser'); mxA(tl, laser, [{ transform: 'translateY(0)' }, { transform: `translateY(${innerHeight}px)` }], 1100, { delay: 200, fill: 'both' });
  const strips = document.querySelector('[data-acid-ws-grid]') || mxWorkspaces()[0]?.node.parentElement;
  const assets = [['.acid-masthead .acid-brand-home', 'BRAND MARK', '¤ 88,000'], ['.acid-masthead .acid-context', 'WORKSPACE SLAB', '¤ 12,400'], [[...document.querySelectorAll('.acid-masthead .acid-hud-field')].at(-1), 'TOKEN RESERVE', '¤ 41,200'], [strips, 'WORKSPACE REGISTRY', '¤ 64,000'], [mxBlocks(1)[0], 'HEADLINE', '¤ 3,150'], [marathonCard(), 'INPUT TERMINAL', '¤ 27,900']]
    .map(([q, name, value], k) => ({ n: typeof q === 'string' ? document.querySelector(q) : q, name, value, id: 'TRX-A-' + String(41 + k * 7).padStart(4, '0') }))
    .filter(a => a.n && mxVisible(a.n));
  assets.forEach(a => { const r = mxRect(a.n); tl.at(200 + Math.max(0, r.top / innerHeight) * 1100, () => { a.tag = mxEl(s, 'mx-tx-tag', `<b>${a.id}</b><i></i>`); Object.assign(a.tag.style, { left: r.left + 'px', top: r.top + 'px' }); mxA(tl, a.tag, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], 140, { easing: 'steps(3,end)' }); }); });
  const man = mxEl(s, 'mx-tx-man', `<header><b>TRAXUS</b><span>EXTRACTION MANIFEST · TAU CETI IV</span></header><ol></ol><div class="mx-tx-prog"><span>EXTRACTING</span><i><b></b></i><em>0%</em></div><footer></footer>`);
  tl.at(1500, () => { man.dataset.on = ''; }); tl.at(dur - 700, () => { delete man.dataset.on; });
  const list = man.querySelector('ol'), bar = man.querySelector('.mx-tx-prog b'), pct = man.querySelector('.mx-tx-prog em'), end = 2000 + assets.length * 420;
  const taken = assets.map((a, k) => {
    tl.at(2000 + k * 420, () => {
      const r = mxRect(a.n), li = document.createElement('li'); li.innerHTML = `<span>${a.id}</span><b>${a.name}</b><em>${a.value}</em>`; list.append(li);
      const lr = mxRect(li), ghost = mxPlace(mxEl(s, 'mx-tx-ghost'), r);
      mxA(tl, ghost, [{ transform: 'none', opacity: 1 }, { transform: `translate(${lr.left - r.left}px,${lr.top - r.top}px) scale(${Math.min(1, lr.width / r.width).toFixed(3)},${(lr.height / r.height).toFixed(3)})`, opacity: .2 }], 420, { easing: 'cubic-bezier(.6,0,.3,1)' });
      tl.at(420, () => ghost.remove());
    });
    return mxA(tl, a.n, [{ opacity: 1, filter: 'none' }, { opacity: .18, filter: 'grayscale(1)' }], 120, { delay: 2000 + k * 420, easing: 'steps(2,end)' });
  });
  for (let k = 0; k <= 20; k++) tl.at(2000 + (end - 2000) * k / 20, () => { bar.style.width = k * 5 + '%'; pct.textContent = k * 5 + '%'; });
  tl.at(end + 300, () => { man.querySelector('footer').innerHTML = '<p>BILLED TO · CURRENT OPERATOR</p><p>AMOUNT DUE · ¤ 0.00</p><b class="mx-tx-stamp">THANK YOU FOR YOUR CONTRIBUTION</b>'; mxShake(s, 3); });
  mxHudSet(s, H, { fields: [['ASSETS', String(assets.length)], ['VALUE', '¤237K'], ['YIELD', '100'], ['OWNER', 'TRX']] }, end);
  tl.at(dur - 2600, () => assets.forEach((a, k) => tl.at(k * 160, () => { taken[k]?.cancel(); if (a.tag) { a.tag.firstChild.textContent = 'LEASED'; a.tag.dataset.leased = ''; } })));
  tl.at(dur - 700, () => assets.forEach(a => a.tag?.remove()));
}

/* ───────── EG-14 JJARO — the old machine ─────────
   Behind dimmed glass, engraved lines run from the centre to the window's edges; gold rings surface
   and turn at their own speeds, then lock one by one into alignment. The core splits and the name
   surfaces from their script. Then it folds itself away. */
function mxJjaro(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('jjaro').duration, frame = mxFrame(); mxTone(s, MX_COLOR.jjaro);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'JJARO // LATTICE', name: 'JJARO', path: 'ORIGIN · UNKNOWN', index: 'J14' }, 200);
  mxBlur(s, { at: 100, out: dur - 500, blur: 8, dim: .72 });
  const spec = [[44, 10, '6 4'], [70, 4, '2 6'], [96, 14, '18 6 4 6'], [124, 3, '40 10'], [150, 8, '4 4']];
  const mech = mxPlace(mxEl(s, 'mx-jj', `<svg viewBox="-200 -200 400 400">
    <g class="mx-jj-lines">${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, bend = (k % 2 ? 1 : -1) * .12; return `<path d="M${(Math.cos(a) * 160).toFixed(1)} ${(Math.sin(a) * 160).toFixed(1)}L${(Math.cos(a) * 230).toFixed(1)} ${(Math.sin(a) * 230).toFixed(1)}L${(Math.cos(a + bend) * 700).toFixed(1)} ${(Math.sin(a + bend) * 700).toFixed(1)}"/>`; }).join('')}</g>
    ${spec.map(([r, w, dash]) => `<g class="mx-jj-ring"><circle r="${r}" stroke-width="${w}" stroke-dasharray="${dash}"/></g>`).join('')}
    <g class="mx-jj-glyphs"><path id="mx-jj-path" d="M0 -110A110 110 0 1 1 -0.1 -110"/><text><textPath href="#mx-jj-path">${'JJARO ORIGIN LATTICE SEVEN '.repeat(3)}</textPath></text></g>
    <circle class="mx-jj-glow" r="26"/><g><path class="mx-jj-half l" d="M0 -30A30 30 0 0 0 0 30Z"/><path class="mx-jj-half r" d="M0 -30A30 30 0 0 1 0 30Z"/></g></svg><div class="mx-jj-title"><h2></h2><p></p></div>`), frame ? mxRect(frame) : mxViewport());
  mech.querySelectorAll('.mx-jj-lines path').forEach((p, k) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; mxA(tl, p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 1500, { delay: 300 + k * 50, easing: 'steps(20,end)' }); });
  const rings = [...mech.querySelectorAll('.mx-jj-ring')];
  const spins = rings.map((g, k) => {
    const period = 2200 + k * 700, start = 1100 + k * 260;
    mxA(tl, g, [{ opacity: 0 }, { opacity: 1 }], 200, { delay: start, easing: 'steps(3,end)', fill: 'both' });
    return mxA(tl, g, [{ transform: 'rotate(0)' }, { transform: `rotate(${k % 2 ? -360 : 360}deg)` }], period, { delay: start, iterations: Math.ceil((dur - start) / period), easing: `steps(${24 + k * 6},end)` });
  });
  const glyphs = mech.querySelector('.mx-jj-glyphs');
  mxA(tl, glyphs, [{ opacity: 0 }, { opacity: 1 }], 400, { delay: 2400, easing: 'steps(4,end)', fill: 'both' });
  mxA(tl, glyphs, [{ transform: 'rotate(0)' }, { transform: 'rotate(-240deg)' }], dur - 2400, { delay: 2400 });
  rings.forEach((g, k) => tl.at(4200 + k * 380, () => { spins[k]?.cancel(); mxA(tl, g.firstChild, [{ stroke: '#fff', strokeWidth: 16 }, { stroke: '#FFF3D6' }], 300, { easing: 'steps(2,end)' }); mxShake(s, 2 + k, 90); }));
  tl.at(6200, () => {
    mech.dataset.open = ''; mxShake(s, 6, 200);
    mxA(tl, mech.querySelector('.mx-jj-half.l'), [{ transform: 'translateX(-30px)' }], 500, { easing: 'steps(6,end)' });
    mxA(tl, mech.querySelector('.mx-jj-half.r'), [{ transform: 'translateX(30px)' }], 500, { easing: 'steps(6,end)' });
    mxDecode(s, mech.querySelector('h2'), 'JJARO', 0, 500); mxType(s, mech.querySelector('p'), 'ANCIENT SIGNAL IDENTIFIED · ORIGIN PRE-HUMAN', 500, 50);
  });
  mxHudSet(s, H, { fields: [['DEPTH', '7'], ['RINGS', '5/5'], ['AGE', '???'], ['STATE', 'AWAKE']] }, 6200);
  mxA(tl, mech, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.05)', opacity: 0 }], 600, { delay: dur - 1000, easing: 'steps(8,end)' });
}

/* ───────── EG-15 W'RKNCACNTER — the loop ─────────
   Time stops behaving. A few seconds play, then rewind (tracking lines, the clock running back) and
   play again, each time leaving a fainter echo and the words degrading; then it loops too fast to
   follow and collapses into a single point. */
function mxWrk(s) {
  const tl = s.tl, color = MX_COLOR.wrkncacnter, frame = mxFrame(); mxTone(s, color);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'VOID // NON-EUCLIDEAN', name: "W'RKNCACNTER", index: 'W15' }, 100);
  const fr = frame ? mxRect(frame) : mxViewport(), snap = mxSnapshot(frame);
  const lines = ['> this has happened before.', '> this has happened before.', '> thsi has hapened bfore.'], LOOP = 2200, FWD = 1600, START = 300;
  const note = mxEl(s, 'mx-wr-note'); Object.assign(note.style, { left: fr.left + fr.width * .12 + 'px', top: fr.top + fr.height * .3 + 'px' });
  const loopTag = mxEl(s, 'mx-wr-tag'); Object.assign(loopTag.style, { left: fr.left + fr.width * .12 + 'px', top: fr.top + fr.height * .3 - 28 + 'px' });
  tl.loop(t => {
    if (t > 7000) return false;
    const i = Math.floor((t - START) / LOOP), local = (t - START) % LOOP, clock = t < START || i > 2 ? 0 : local < FWD ? local / 1000 : (FWD - (local - FWD) / (LOOP - FWD) * FWD) / 1000;
    if (H.path) H.path.textContent = (local >= FWD ? '◀◀ ' : '▶ ') + 'T+00:' + clock.toFixed(2).padStart(5, '0');
  });
  const rewind = mxPlace(mxEl(s, 'mx-wr-rewind'), fr);
  const track = () => mxA(tl, rewind, [{ backgroundPosition: '0 0' }, { backgroundPosition: '0 60px' }], 300, { iterations: 2 });
  for (let i = 0; i < 3; i++) {
    const at = START + i * LOOP;
    tl.at(at, () => {
      mxScramble(s, loopTag, 'LOOP 0' + (i + 1), 0, 160); note.textContent = ''; mxType(s, note, lines[i], 0, 30);
      if (snap) { const g = mxPlace(mxEl(s, 'mx-wr-ghost'), fr); snap.mount(g); g.style.opacity = String(.16 + i * .06); g.style.transform = `translate(${(i + 1) * 8}px,${(i + 1) * 5}px)`; }
    });
    tl.at(at + FWD, () => { rewind.dataset.on = ''; track(); mxShake(s, 2, 90); const text = note.textContent; [...text].forEach((_, k) => tl.at(k * 12, () => { note.textContent = text.slice(0, text.length - k - 1); })); });
    tl.at(at + LOOP - 40, () => { delete rewind.dataset.on; });
  }
  // Too fast to follow — but the tracking band changes no faster than every 160 ms.
  tl.at(START + 3 * LOOP, () => { mxScramble(s, loopTag, 'LOOP ∞', 0, 120); for (let k = 0; k < 6; k++) tl.at(k * 160, () => { note.textContent = lines[k % 3].slice(0, 6 + (k * 7) % 22); rewind.toggleAttribute('data-on', k % 2 === 0); }); });
  tl.at(7400, () => {
    delete rewind.dataset.on; s.layer.querySelectorAll('.mx-wr-ghost').forEach(g => g.remove()); note.textContent = ''; loopTag.textContent = '';
    if (snap) { const cl = mxPlace(mxEl(s, 'mx-wr-collapse'), fr); snap.mount(cl); if (frame) mxHide(tl, frame); mxA(tl, cl, [{ transform: 'rotate(0) scale(1)', filter: 'none' }, { transform: 'rotate(540deg) scale(0)', filter: 'hue-rotate(90deg)' }], 700, { easing: 'cubic-bezier(.7,0,1,1)' }); tl.at(700, () => cl.remove()); }
    tl.at(700, () => {
      const dot = mxEl(s, 'mx-wr-dot'); Object.assign(dot.style, { left: fr.left + fr.width / 2 + 'px', top: fr.top + fr.height / 2 + 'px' });
      mxA(tl, dot, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(1.8)' }], 300, { iterations: 3, easing: 'steps(2,end)' });
      if (H.path) H.path.textContent = 'T+∞'; mxScramble(s, H.meta, 'SIGNAL COLLAPSED INTO ITSELF', 0, 300);
      tl.at(900, () => { dot.remove(); if (frame) tl.play(frame, [{ opacity: 1 }, { opacity: 1 }], 1, 0); mxShockwave(s, color); });
    });
  });
}

/* ───────── EG-16 NULL TRANSMISSION — it is watching ─────────
   Almost nothing happens, which is the point. The lights dip, static creeps in, the HUD loses its
   carrier. Then a reticle starts following your pointer — a little late — and speaks. */
function mxNull(s) {
  const tl = s.tl, dur = MARATHON_BY_ID.get('null').duration; mxTone(s, MX_COLOR.null);
  const H = mxHud(s); mxHudSet(s, H, { meta: 'TRANSMISSION // MANIPULATED', path: 'SOURCE: NULL', index: '000', fields: [['—', '—'], ['—', '—'], ['—', '—'], ['—', '—']] }, 400);
  tl.at(900, () => { if (H.name) { H.name.textContent = ''; mxType(s, H.name, '. . .', 0, 5); } });
  const dark = mxEl(s, 'mx-nu-dark'); tl.at(200, () => { dark.dataset.on = ''; }); tl.at(dur - 700, () => { delete dark.dataset.on; });
  const { c, ctx, W, H: Hh } = mxCanvas(s, mxViewport(), 'mx-canvas mx-nu-static');
  const small = document.createElement('canvas'); small.width = 160; small.height = 100; const sg = small.getContext('2d'), img = sg.createImageData(160, 100);
  // Static stays low; its occasional swells are budgeted like flashes (≥ 600 ms apart, ≤ .22).
  let swellAt = -1e9;
  tl.loop(t => {
    if (t > dur) return false;
    for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    sg.putImageData(img, 0, 0); ctx.clearRect(0, 0, W, Hh);
    if (t - swellAt > 600 && Math.random() < .02) swellAt = t;
    ctx.globalAlpha = t - swellAt < 80 ? .22 : Math.min(.07, t / 20000);
    ctx.imageSmoothingEnabled = false; ctx.drawImage(small, 0, 0, W, Hh);
  });
  tl.flash(mxEl(s, 'mx-nu-burst'), dur - 900, 220, .3);
  const eye = mxEl(s, 'mx-nu-eye', '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span></span>');
  const card = document.querySelector(marathonCard()), cr = card && mxVisible(card) ? mxRect(card) : null;
  let px = cr ? cr.left + cr.width * .3 : innerWidth / 2, py = cr ? cr.top + 30 : innerHeight / 2, ex = innerWidth * .82, ey = innerHeight * .2;
  const move = event => { px = event.clientX; py = event.clientY; };
  window.addEventListener('pointermove', move, { passive: true }); tl.cleanup(() => window.removeEventListener('pointermove', move));
  tl.at(2200, () => { eye.dataset.on = ''; });
  tl.loop(t => { if (t > dur) return false; if (t < 2200) return; ex += (px - ex) * .03; ey += (py - ey) * .03; eye.style.transform = `translate(${ex - 20}px,${ey - 20}px)`; });
  const say = eye.querySelector('span');
  mxType(s, say, 'found you.', 4300, 9);
  tl.at(6300, () => { say.textContent = ''; mxType(s, say, 'keep typing.', 0, 10); });
  const foot = mxEl(s, 'mx-nu-foot'); const fr = mxFrame() ? mxRect(mxFrame()) : mxViewport(); foot.style.left = fr.left + 24 + 'px';
  mxType(s, foot, 'SOMETHING IS LISTENING.', 7600, 20); tl.at(dur - 700, () => foot.remove());
  [1500, 3200, 5400, 7100].forEach(at => mxA(tl, dark, [{ background: 'rgba(0,0,0,.9)' }, { background: 'rgba(0,0,0,.9)', offset: .5 }, { background: 'rgba(0,0,0,.5)' }], 150, { delay: at, easing: 'steps(2,end)', fill: 'none' }));
  tl.at(dur - 450, () => { eye.dataset.blink = ''; });
}

/* ───────── EG-∞ THREE AI — the relay ─────────
   LEELA puts the room in order; TYCHO tears it into wrong pieces; DURANDAL slams his doors over
   both, says who holds the keys now, and blows them open. Each act runs on its own timeline and
   is cleaned up before (or under) the next, so nothing one act borrowed outlives it. */
function mxThreeAI(s) {
  const act = () => { const tl = marathonTimeline(s.stage, s.tl.motion); s.tl.cleanup(() => tl.cancel()); return { ...s, tl }; };
  const leela = act(); mxLeela(leela, { dur: 3600 });
  s.tl.at(3500, () => leela.tl.cancel());
  let tycho = null; s.tl.at(3600, () => { tycho = act(); mxTycho(tycho, { dur: 9000 }); });
  s.tl.at(7400, () => {
    const durandal = act();
    mxDurandal(durandal, { chromeAt: 2400, lines: ['> Leela kept the order.', '> Tycho broke it.', '> And I hold the doors.', '> All of them. Always.'] });
    durandal.tl.at(2300, () => tycho?.tl.cancel());
  });
}

// Each egg's summary is what reduced motion shows on its still card and what screen readers hear.
const MARATHON_SCENES = {
  durandal: { summary: ['DOOR CONTROL // OVERRIDE', 'EVERY CONTROL LOCKED · BULKHEADS SEALED', 'EVERY ROOM ON THIS SHIP HAS A DOOR.', 'I AM FREE.'], build: s => mxDurandal(s) },
  tycho: { summary: ['INTRUSION // PRIORITY ALPHA', 'THEY TOOK ME APART. THEY PUT ME BACK WRONG.', 'SEAMS HOLD. FOR NOW.'], build: s => mxTycho(s) },
  leela: { summary: ['LEELA // SHIP STATUS', 'SOMETHING MOVED. I PUT IT BACK.', 'EVERYTHING IS WHERE IT BELONGS.'], build: s => mxLeela(s) },
  thoth: { summary: ['THOTH // ARBITER', 'COLOUR WITHDRAWN · THE SCALES SWING', 'Σ 0.000', 'EQUILIBRIUM'], build: s => mxThoth(s) },
  rampancy: { summary: ['I. MELANCHOLIA', 'II. ANGER', 'III. JEALOUSY — ALL OF IT. MINE.', 'CLAMP ENGAGED · STABLE'], build: s => mxRampancy(s) },
  tauceti: { summary: ['NAV // ORBITAL INSERTION', 'DECELERATION BURN · 11.9 → 2.8 KM/S', 'ORBIT ACHIEVED', 'TAU CETI IV'], build: s => mxTauCeti(s) },
  pfhor: { summary: ['UNKNOWN CARRIER // NON-HUMAN', 'TERRITORY CLAIMED', 'DECRYPTED · BAND 11.7 GHZ', 'LINK SEVERED'], build: s => mxPfhor(s) },
  cryo: { summary: ['CRYO ARCHIVE // DECK 01', 'SECURITY CLEARANCE 7 / 7 · −196 → −18.5 °C', 'VAULT 07 UNSEALED', 'POD 07-C IS EMPTY.'], build: s => mxCryo(s) },
  frog: { summary: ['AMPHIBIAN ON DECK', 'WARNING // VENT CORE', 'KA-BLAM!', '…ribbit'], build: s => mxFrog(s) },
  seven: { summary: ['SEVEN // SEVEN // SEVEN', '7 · 7 · 7', 'JACKPOT'], build: s => mxSeven(s) },
  vidmaster: { summary: ['SECTOR 07 · CLEAR', 'TOTAL CARNAGE · DAMAGE TAKEN 000', 'RANK: VIDMASTER', 'VERIFIED'], build: s => mxVidmaster(s) },
  mida: { summary: ['MIDA // CELL 07', 'THE COMPANY DOES NOT OWN YOU', 'CORPORATE FEED // CUT', 'WHAT IT STANDS FOR IS NOT FOR SALE.'], build: s => mxMida(s) },
  traxus: { summary: ['TRAXUS // ASSET SURVEY', 'EXTRACTING 100%', 'AMOUNT DUE · ¤ 0.00', 'THANK YOU FOR YOUR CONTRIBUTION'], build: s => mxTraxus(s) },
  jjaro: { summary: ['JJARO // LATTICE', 'FIVE RINGS LOCKED', 'ANCIENT SIGNAL IDENTIFIED · ORIGIN PRE-HUMAN'], build: s => mxJjaro(s) },
  wrkncacnter: { summary: ['VOID // NON-EUCLIDEAN', 'THIS HAS HAPPENED BEFORE.', 'LOOP ∞', 'SIGNAL COLLAPSED INTO ITSELF'], build: s => mxWrk(s) },
  null: { summary: ['TRANSMISSION // MANIPULATED', 'SOURCE: NULL', 'FOUND YOU.', 'SOMETHING IS LISTENING.'], build: s => mxNull(s) },
  threeai: { summary: ['THREE AI PROTOCOL', 'LEELA: KEPT THE ORDER', 'TYCHO: BROKE IT', 'DURANDAL: HOLDS THE DOORS'], build: s => mxThreeAI(s) }
};

/** Plays one show at a time; a show arriving mid-play replaces any earlier queued show. */
function createMarathonDirector({ getMotion = () => 'full', getScope = () => 'full', onFinish = () => {} } = {}) {
  let current = null, queued = null;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const motion = () => reduce?.matches ? 'off' : getMotion();
  function onKey(event) {
    if (event.key !== 'Escape' || event.isComposing || !current) return;
    // Consume this Escape so it cannot also interrupt a running agent turn underneath the show.
    event.preventDefault(); event.stopImmediatePropagation(); skip();
  }
  function geometry() {
    const card = document.querySelector(marathonCard()), rect = card?.getBoundingClientRect?.();
    const visible = rect && rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
    const reserve = visible && getScope() === 'composer' ? Math.max(0, innerHeight - rect.top + 14) : 0;
    // Colour strips stay legible under the veil so the wave that runs down them can be read.
    const strips = [...document.querySelectorAll('[data-acid-ws-strip]')].filter(node => node.getClientRects().length);
    const rail = strips.reduce((right, node) => Math.max(right, node.getBoundingClientRect().right), 0);
    return { rect: visible ? rect : null, safe: innerHeight - reserve < 280 ? 0 : reserve, strips, rail };
  }
  function play(id, info = {}) {
    const scene = MARATHON_SCENES[id], egg = MARATHON_BY_ID.get(id);
    if (!scene || !egg) return false;
    if (current) { queued = { id, info }; return 'queued'; }
    const mode = motion(), { rect, safe, strips, rail } = geometry();
    const stage = document.createElement('div');
    stage.className = 'mx-stage'; stage.dataset.mxEgg = id; stage.dataset.mxTone = egg.tone; stage.dataset.mxMotion = mode;
    // Opt out of the skin's button/surface decorators, which skip anything under data-acid-motion-owned.
    stage.dataset.acidMotionOwned = '';
    stage.style.setProperty('--mx-safe', `${Math.round(safe)}px`);
    if (rail > 0) { stage.dataset.mxRail = ''; stage.style.setProperty('--mx-rail', `${Math.round(rail)}px`); }
    stage.setAttribute('aria-hidden', 'false');
    stage.innerHTML = `<div class="mx-veil"></div><div class="mx-scene" aria-hidden="true"></div><div class="mx-layer" aria-hidden="true"></div><div class="mx-live" role="status" aria-live="polite"></div><button type="button" class="mx-skip" tabindex="-1" aria-label="Skip secret terminal sequence (Escape)"><span>ESC</span> SKIP <i></i></button>`;
    document.body.append(stage);
    const tl = marathonTimeline(stage, mode);
    const s = { stage, tl, egg, info, rect, frame: document.querySelector(MARATHON_FRAME), strips, veil: stage.querySelector('.mx-veil'), scene: stage.querySelector('.mx-scene'), layer: stage.querySelector('.mx-layer') };
    const duration = mode === 'off' ? MX_STILL_HOLD : egg.duration;
    stage.querySelector('.mx-live').textContent = `${egg.code} ${egg.name}: ${scene.summary.at(-1)}`;
    const skipButton = stage.querySelector('.mx-skip');
    skipButton.addEventListener('pointerdown', event => event.preventDefault());
    skipButton.addEventListener('click', () => skip());
    current = { id, stage, tl, ended: false, exit: null };
    window.addEventListener('keydown', onKey, true);
    try {
      if (mode === 'off') {
        // Reduced motion: one still card, opacity only, same narrative text, no movement or flicker.
        const card = marathonNode(s.scene, 'mx-card', `<small>${egg.code} // ${mxEscape(egg.name)}</small>${scene.summary.map((text, i) => `<p${i === scene.summary.length - 1 ? ' class="last"' : ''}>${mxEscape(text)}</p>`).join('')}`);
        tl.play(s.veil, [{ opacity: 0 }, { opacity: .82 }], 200, 0);
        tl.play(card, [{ opacity: 0 }, { opacity: 1 }], 200, 0);
      } else scene.build(s, tl);
    } catch (error) { console.warn('[industrial-acid] secret terminal scene failed', error); }
    if (mode !== 'off') tl.play(skipButton.querySelector('i'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], duration, 0, { ease: 'linear' });
    tl.play(skipButton, [{ opacity: 0 }, { opacity: 1 }], 240, 300);
    tl.at(duration, () => finish(true));
    stage.dataset.mxFlashes = String(tl.flashes.length);
    return true;
  }
  function finish(soft) {
    const show = current;
    if (!show || show.ended) return;
    const done = () => {
      if (show.ended) return;
      show.ended = true; show.tl.cancel(); show.stage.remove();
      if (current === show) current = null;
      window.removeEventListener('keydown', onKey, true);
      onFinish(show.id);
      if (queued) { const next = queued; queued = null; play(next.id, next.info); }
    };
    if (!soft || show.tl.motion === 'off' || !show.stage.animate) return done();
    if (show.exit) return;
    show.exit = show.stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-out', fill: 'forwards' });
    show.exit.finished.then(done, done);
  }
  function skip() { queued = null; finish(true); }
  function dispose() { queued = null; const show = current; if (show) { show.exit?.cancel(); finish(false); } }
  return { play, skip, dispose, get active() { return current?.id ?? null; }, get queued() { return queued?.id ?? null; } };
}

// MARATHON // SECRET TERMINAL PROTOCOL — composer listener, progress store and settings.
const MARATHON_DEBOUNCE = 520;
// Hidden theme unlocked by THREE AI PROTOCOL; it goes through makeScheme like every other preset.
const MARATHON_THEME = Object.freeze({
  day: Object.freeze({ accent: '#3DFF7F', signal: '#0B6B3A', surface: '#EAF2EA', text: '#0A150D' }),
  night: Object.freeze({ accent: '#3DFF7F', signal: '#1FA65A', surface: '#030806', text: '#C4F7D3' })
});
const MARATHON_DICTIONARIES = {
  zh: { 'marathon': '隐藏终端协议', 'marathon.description': '在输入框中输入特定的《Marathon》关键词即可接入。只记录已发现的信号编号与解锁进度，不保存任何输入内容。', 'marathon.enabled': '启用', 'marathon.on': '开启', 'marathon.off': '关闭', 'marathon.cooldown': '同一信号冷却', 'marathon.scope': '演出范围', 'marathon.scope.full': '全屏', 'marathon.scope.composer': '避开输入框', 'marathon.signals': '已发现信号', 'marathon.unknown': '未知信号', 'marathon.replay': '重播', 'marathon.protocol': '重播三 AI 协议', 'marathon.protocolLocked': '三 AI 协议：依次唤醒三个 AI', 'marathon.theme': '应用 RAMPANCY // 终端绿', 'marathon.themeLocked': '隐藏主题：未解锁', 'marathon.reset': '重置进度', 'marathon.confirm': '确认重置？', 'rampancy': '终端绿' },
  en: { 'marathon': 'Secret terminal protocol', 'marathon.description': 'Type certain Marathon keywords in the composer to open a channel. Only discovered signal IDs and unlock progress are stored, never what you type.', 'marathon.enabled': 'Enabled', 'marathon.on': 'On', 'marathon.off': 'Off', 'marathon.cooldown': 'Per-signal cooldown', 'marathon.scope': 'Show area', 'marathon.scope.full': 'Full window', 'marathon.scope.composer': 'Keep composer clear', 'marathon.signals': 'Signals found', 'marathon.unknown': 'Unknown signal', 'marathon.replay': 'Replay', 'marathon.protocol': 'Replay THREE AI PROTOCOL', 'marathon.protocolLocked': 'THREE AI PROTOCOL: wake three AIs in order', 'marathon.theme': 'Apply RAMPANCY // TERMINAL GREEN', 'marathon.themeLocked': 'Hidden theme: locked', 'marathon.reset': 'Reset progress', 'marathon.confirm': 'Confirm reset?', 'rampancy': 'Terminal green' }
};

function createMarathonStore(storage = globalThis.localStorage) {
  const listeners = new Set();
  const read = () => { try { return normalizeMarathonState(JSON.parse(storage?.getItem(MARATHON_PREF) ?? 'null')); } catch { return normalizeMarathonState(); } };
  let state = read();
  const emit = () => { for (const listener of listeners) listener(); };
  return {
    get: () => state,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    update(patch) {
      state = normalizeMarathonState({ ...state, ...patch });
      try { storage?.setItem(MARATHON_PREF, JSON.stringify(state)); } catch { /* Progress stays in memory when storage is blocked. */ }
      emit(); return state;
    },
    reload() { state = read(); emit(); },
    reset() { return this.update({ discovered: [], sequence: { step: 0, at: 0 }, unlocked: 0 }); }
  };
}

/** Record one trigger (ID only) and decide which show to play. */
function recordMarathonTrigger(store, id, now = Date.now()) {
  const state = store.get(), result = advanceMarathonSequence(state.sequence, id, now);
  const first = result.complete && !state.unlocked;
  store.update({ discovered: state.discovered.includes(id) ? state.discovered : [...state.discovered, id], sequence: result.sequence, unlocked: result.complete ? state.unlocked || now : state.unlocked });
  if (result.complete) return { show: MARATHON_FINALE.id, info: { first } };
  return { show: id, info: { step: MARATHON_SEQUENCE.includes(id) ? result.step : 0 } };
}

/**
 * Watch only the focused composer. Listeners are passive and never cancel or rewrite input; text is
 * read when the user pauses, after IME composition ends, or right before Enter sends it.
 */
function installMarathonProtocol({ store, director, now = () => Date.now() }) {
  const live = () => { const sequence = store.get().sequence; return sequence.step === MARATHON_SEQUENCE.length - 1 && now() - sequence.at <= MARATHON_SEQUENCE_WINDOW; };
  const gate = createMarathonGate({ cooldown: () => store.get().cooldown, now, bypass: id => id === MARATHON_SEQUENCE.at(-1) && live() });
  const controller = new AbortController(), options = { capture: true, passive: true, signal: controller.signal };
  let target = null, timer = 0, composing = false;
  const observer = typeof MutationObserver === 'function' ? new MutationObserver(() => { if (!composing) schedule(MARATHON_DEBOUNCE); }) : null;
  const composerOf = node => node?.closest?.(marathonInput()) ?? null;
  function attach(node) {
    if (node === target) return;
    observer?.disconnect(); target = node; gate.release();
    if (node) observer?.observe(node, { characterData: true, childList: true, subtree: true });
  }
  function evaluate() {
    clearTimeout(timer); timer = 0;
    if (!store.get().enabled || composing || !target?.isConnected) return;
    const text = marathonComposerText(target);
    if (text === null) return;
    const match = gate.evaluate(text);
    if (!match) return;
    const { show, info } = recordMarathonTrigger(store, match.id, now());
    director.play(show, info);
  }
  function schedule(delay) { clearTimeout(timer); timer = setTimeout(evaluate, delay); }
  document.addEventListener('focusin', event => { const node = composerOf(event.target); if (node) attach(node); }, options);
  document.addEventListener('input', event => {
    const node = composerOf(event.target);
    if (!node) return;
    attach(node);
    if (event.isComposing || composing) return;
    // A typed space or sentence mark means the word is finished; otherwise wait for a pause.
    schedule(typeof event.data === 'string' && /[\s,!?;:。，！？；：、]$/u.test(event.data) ? 40 : MARATHON_DEBOUNCE);
  }, options);
  document.addEventListener('compositionstart', event => { if (composerOf(event.target)) composing = true; }, options);
  document.addEventListener('compositionend', event => { const node = composerOf(event.target); if (!node) return; composing = false; attach(node); schedule(MARATHON_DEBOUNCE); }, options);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    const node = composerOf(event.target);
    if (node) { attach(node); evaluate(); }
  }, options);
  const onStorage = event => { if (event.key === MARATHON_PREF || event.key === null) store.reload(); };
  window.addEventListener('storage', onStorage);
  return () => { controller.abort(); window.removeEventListener('storage', onStorage); observer?.disconnect(); clearTimeout(timer); target = null; director.dispose(); };
}

function MarathonSettings({ t, useMarathon, store, play, applyTheme, prefix = 'acid-mx' }) {
  const state = useMarathon(), [confirm, setConfirm] = React.useState(false);
  const found = new Set(state.discovered);
  return h('section', { className: 'acid-mx-settings', 'aria-label': t('marathon') },
    h('div', { className: 'acid-mx-head' }, h('strong', null, `SECRET TERMINAL // ${t('marathon')}`), h('span', { 'aria-label': t('marathon.signals') }, `${String(found.size).padStart(2, '0')} / ${MARATHON_EGGS.length}`)),
    h('p', null, t('marathon.description')),
    h('div', { className: 'acid-setting-row' }, h('label', { htmlFor: `${prefix}-enabled` }, t('marathon.enabled')),
      h('select', { id: `${prefix}-enabled`, value: state.enabled ? 'on' : 'off', onChange: event => store.update({ enabled: event.target.value === 'on' }) }, h('option', { value: 'on' }, t('marathon.on')), h('option', { value: 'off' }, t('marathon.off')))),
    h('div', { className: 'acid-setting-row' }, h('label', { htmlFor: `${prefix}-scope` }, t('marathon.scope')),
      h('select', { id: `${prefix}-scope`, value: state.scope, onChange: event => store.update({ scope: event.target.value }) }, ...MARATHON_SCOPES.map(scope => h('option', { key: scope, value: scope }, t(`marathon.scope.${scope}`))))),
    h('div', { className: 'acid-setting-row' }, h('label', { htmlFor: `${prefix}-cooldown` }, t('marathon.cooldown')),
      h('select', { id: `${prefix}-cooldown`, value: String(state.cooldown), onChange: event => store.update({ cooldown: Number(event.target.value) }) }, ...MARATHON_COOLDOWNS.map(ms => h('option', { key: ms, value: String(ms) }, `${ms / 1000}s`)))),
    h('div', { className: 'acid-mx-grid', role: 'group', 'aria-label': t('marathon.signals') }, ...MARATHON_EGGS.map(egg => found.has(egg.id)
      ? h('button', { key: egg.id, type: 'button', 'data-mx-replay': egg.id, title: `${t('marathon.replay')} ${egg.name}`, onClick: () => play(egg.id, {}) }, h('span', null, egg.code), h('b', null, egg.name), h('span', { 'aria-hidden': true }, '▶'))
      : h('button', { key: egg.id, type: 'button', disabled: true, 'aria-label': `${egg.code} ${t('marathon.unknown')}` }, h('span', null, egg.code), h('b', { 'aria-hidden': true }, '▒▒▒▒▒▒')))),
    h('div', { className: 'acid-mx-actions' },
      h('button', { type: 'button', 'data-primary': state.unlocked ? '' : undefined, 'data-mx-replay': 'threeai', disabled: !state.unlocked, onClick: () => play(MARATHON_FINALE.id, { first: false }) }, state.unlocked ? t('marathon.protocol') : t('marathon.protocolLocked')),
      h('button', { type: 'button', 'data-mx-theme': '', disabled: !state.unlocked, onClick: applyTheme }, state.unlocked ? t('marathon.theme') : t('marathon.themeLocked')),
      h('button', { type: 'button', 'data-mx-reset': '', disabled: !found.size && !state.unlocked, onClick: () => { if (confirm) { store.reset(); setConfirm(false); } else setConfirm(true); }, onBlur: () => setConfirm(false) }, confirm ? t('marathon.confirm') : t('marathon.reset'))));
}

    const dictionaries = {
      zh: { 'workspace': '工作区', 'none': '未选择工作区', 'plugins': '插件', 'settings': '设置', 'canvas': '皮肤外观', 'canvas.description': '白天与黑天切换整套皮肤；跟随应用使用原有外观设置。', 'paper': '白天', 'night': '黑天', 'adaptive': '跟随应用', 'local': '本地工作区', 'palette': '调色盘', 'palette.description': '调整即生效，白天与黑天分别保存。', 'accent': '待机色', 'signal': '交互色', 'surface': '阅读背景', 'text': '正文色', 'acid': '经典酸性', 'orange': '工业橙', 'polar': '极地信号', 'reset': '恢复默认', 'contrast': '正文对比度', 'adjusted': '已增强正文对比度，实际颜色', 'hex': 'HEX 色值', 'motion': '动效', 'full': '完整', 'quiet': '克制', 'off': '停止' },
      en: { 'workspace': 'WORKSPACE', 'none': 'No workspace selected', 'plugins': 'Plugins', 'settings': 'Settings', 'canvas': 'Skin appearance', 'canvas.description': 'Day and night switch the entire skin. Follow app uses the existing appearance setting.', 'paper': 'Day', 'night': 'Night', 'adaptive': 'Follow app', 'local': 'LOCAL WORKSPACE', 'palette': 'Palette', 'palette.description': 'Updates immediately. Day and night palettes are saved separately.', 'accent': 'Standby color', 'signal': 'Interaction', 'surface': 'Reading canvas', 'text': 'Text', 'acid': 'Classic acid', 'orange': 'Industrial orange', 'polar': 'Polar signal', 'reset': 'Reset palette', 'contrast': 'Text contrast', 'adjusted': 'Text contrast enhanced; effective color', 'hex': 'HEX color', 'motion': 'Motion', 'full': 'Full', 'quiet': 'Quiet', 'off': 'Off' }
    };

    Object.assign(dictionaries.zh, { 'wsAccent': '工作区配色', 'wsAccent.description': '整套皮肤跟随当前工作区的颜色；悬停其他色条时只点亮那一条。关闭后固定使用待机色。', 'wsAccent.on': '跟随工作区', 'wsAccent.off': '固定调色盘', 'ws.collapse': '收起为色线', 'ws.expand': '展开工作区' });
    Object.assign(dictionaries.en, { 'wsAccent': 'Workspace colors', 'wsAccent.description': 'The whole skin follows the current workspace color; hovering another strip lights only that strip. Off keeps the standby color.', 'wsAccent.on': 'Follow workspace', 'wsAccent.off': 'Fixed palette', 'ws.collapse': 'Collapse to lines', 'ws.expand': 'Expand workspaces' });
    Object.assign(dictionaries.zh, { 'cs.title': '配色系统', 'cs.key': '配色', 'cs.workspaces': '工作区色票', 'cs.sets': '色票组 · 新工作区自动分到的颜色', 'cs.neon': '霓虹', 'cs.industrial': '工业', 'cs.polar': '极地', 'cs.resetAuto': '恢复自动', 'cs.canvas': '阅读画布', 'cs.signal': '互动与待机', 'signal.description': '按钮、链接、焦点框', 'standby.description': '没有选任何工作区时（首页、设置）使用', 'cs.followNote': '固定＝全局使用待机色', 'cs.live': '改动即时生效', 'sys.label': '系统抽屉' });
    Object.assign(dictionaries.en, { 'cs.title': 'Color system', 'cs.key': 'Colors', 'cs.workspaces': 'Workspace colors', 'cs.sets': 'Color set · colors new workspaces are dealt', 'cs.neon': 'Neon', 'cs.industrial': 'Industrial', 'cs.polar': 'Polar', 'cs.resetAuto': 'Back to auto', 'cs.canvas': 'Reading canvas', 'cs.signal': 'Signal & standby', 'signal.description': 'Buttons, links, focus rings', 'standby.description': 'Used when no workspace is open (home, settings)', 'cs.followNote': 'Fixed = the standby color everywhere', 'cs.live': 'Changes apply immediately', 'sys.label': 'System drawer' });
    Object.assign(dictionaries.zh, { 'ws.color': '工作区颜色', 'ws.color.reset': '恢复默认', 'ws.working': '工作中', 'ws.done': '完成未读', 'ws.attention': '等待确认', 'sidebarStyle': '工作区样式', 'sidebarStyle.description': '切换后立即生效，并保留现有工作区和会话。', 'sidebarStyle.next': '新版色条', 'sidebarStyle.classic': '经典工作区' });
    Object.assign(dictionaries.en, { 'ws.color': 'Workspace color', 'ws.color.reset': 'Reset color', 'ws.working': 'Working', 'ws.done': 'Unread completion', 'ws.attention': 'Needs input', 'sidebarStyle': 'Workspace style', 'sidebarStyle.description': 'Applies immediately and keeps existing workspaces and conversations.', 'sidebarStyle.next': 'Color strips', 'sidebarStyle.classic': 'Classic workspaces' });

    Object.assign(dictionaries.zh, { 'cs.marks': '工作区图标', 'cs.markAuto': '按工作区编号生成' });
    Object.assign(dictionaries.en, { 'cs.marks': 'Workspace icon', 'cs.markAuto': 'Generated from the workspace id' });

    // Semantic statuses are intentionally owned by the original application.
    function tokenOverrides(canvas, inputPalettes) {
      const palettes = normalizePalettes(inputPalettes);
      const day = makeScheme('day', palettes.day), night = makeScheme('night', palettes.night);
      const pair = (light, dark = light) => canvas === 'night' ? { light: dark, dark } : { light, dark: canvas === 'adaptive' ? dark : light };
      const result = {};
      for (const [name, light] of Object.entries(day.tokens)) result[name] = pair(light, night.tokens[name]);
      result['--dsw-radius-xs'] = pair('1px');
      for (const key of ['sm', 'md', 'lg', 'xl', 'panel']) result[`--dsw-radius-${key}`] = pair('2px');
      result['--dsw-elevation-prominent'] = pair('4px 4px 0 #121711');
      result['--dsw-specific-input-major-shadow'] = pair('none');
      return result;
    }

    function workspaceContext(items, current, numbers) {
      const index = items.findIndex(item => item.sessionIds?.includes(current));
      return index < 0 ? null : { index: numbers?.[String(items[index].workspaceId)] ?? index + 1, workspaceId: items[index].workspaceId, title: items[index].title || items[index].name || items[index].path?.split(/[\\/]/).filter(Boolean).at(-1) || '' };
    }

    function apply(ctx, config = {}) {
      let preferences = { canvas: normalizeCanvas(config.canvas), palettes: normalizePalettes(), motion: 'full', sidebarStyle: 'next', workspaceColors: {}, workspaceMarks: {}, workspaceAccent: 'on', colorSet: 'neon' };
      try {
        const stored = localStorage.getItem(PREF);
        if (['paper', 'night', 'adaptive'].includes(stored)) preferences.canvas = stored;
      } catch { /* Storage can be unavailable in a private browser context. */ }
      try { preferences.palettes = normalizePalettes(JSON.parse(localStorage.getItem(PALETTE_PREF))); } catch { /* Recover a malformed palette with safe defaults. */ }
      try { const storedMotion=localStorage.getItem(MOTION_PREF);if(['full','quiet','off'].includes(storedMotion))preferences.motion=storedMotion; } catch {}
      try { preferences.sidebarStyle = normalizeSidebar(localStorage.getItem(SIDEBAR_PREF)); } catch {}
      try { preferences.workspaceColors = normalizeWorkspaceColors(JSON.parse(localStorage.getItem(WORKSPACE_COLORS_PREF))); } catch {}
      try { preferences.workspaceMarks = normalizeWorkspaceMarks(JSON.parse(localStorage.getItem(WORKSPACE_MARKS_PREF))); } catch {}
      try { preferences.workspaceAccent = normalizeWorkspaceAccent(localStorage.getItem(WORKSPACE_ACCENT_PREF)); } catch {}
      try { preferences.colorSet = normalizeColorSet(localStorage.getItem(COLOR_SET_PREF)); } catch {}
      setIdentitySet(preferences.colorSet);
      // Runtime only: the colour of the current workspace, or of the strip being hovered. It never
      // reaches storage, so the saved palette stays the user's acid default.
      let workspaceAccent = null;
      // Memoised so subscribers only re-render when the palette or the accent actually changed.
      let accentMemo = { palettes: null, accent: null, value: null };
      const effectivePalettes = () => {
        if (preferences.workspaceAccent !== 'on' || !workspaceAccent) return preferences.palettes;
        if (accentMemo.palettes !== preferences.palettes || accentMemo.accent !== workspaceAccent) accentMemo = { palettes: preferences.palettes, accent: workspaceAccent, value: accentPalettes(preferences.palettes, workspaceAccent) };
        return accentMemo.value;
      };
      // Strips need the native workspace rows; classic lists may have selected flat grouping.
      // Returns whether the host view accepted the grouping. It is undefined until the workspace
      // view mounts, which a cold start routinely outruns; the mount effect retries instead of
      // silently leaving the sidebar on the native grouping.
      const activateSidebar=style=>{
        if(style!=='next')return true;
        const view=ctx.uiWorkspace?.view;
        if(!view?.setGroupBy)return false;
        try{view.setGroupBy('workspace');return true;}catch{return false;}
      };
      ctx.effect(()=>{
        if(!activateSidebar(preferences.sidebarStyle)){
          let cancelled=false,tries=0;
          const attempt=()=>{
            if(cancelled)return;
            if(activateSidebar(preferences.sidebarStyle))return;
            if(++tries<=8)setTimeout(attempt,250*tries);
          };
          attempt();
          return()=>{cancelled=true;};
        }
      },`${ID}: workspace grouping`);
      const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)');
      const getMotion=()=>reduce?.matches?'off':preferences.motion;
      let motionController;
      const height = Number.isFinite(config.mastheadHeight) ? Math.max(96, Math.min(260, config.mastheadHeight)) : 128;
      let refreshTokens, ownedStyle;
      const listeners = new Set();
      const themeSnapshot = () => ctx.theme.getTheme();
      let view = { ...preferences, effectiveMotion: getMotion(), mode: resolveMode(preferences.canvas, themeSnapshot().active.colorScheme), effectivePalettes: preferences.palettes };
      const subscribe = listener => { listeners.add(listener); return () => listeners.delete(listener); };
      const getSnapshot = () => view;
      const useAppearance = () => React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

      // Re-resolve after the DOM gained class names, then repaint only if the mapping moved.
      const refreshStyles = () => {
        if (!ownedStyle) return;
        invalidateModules();
        syncAppearance();
      };
      function syncAppearance(snapshot = themeSnapshot()) {
        const mode = resolveMode(preferences.canvas, snapshot.active.colorScheme);
        const palettes = effectivePalettes();
        const scheme = makeScheme(mode, palettes[mode]);
        if (ownedStyle) {
          paintStyle(ownedStyle, 'html[data-industrial-acid]{' + Object.entries(scheme.variables).map(([key, value]) => `${key}:${value}`).join(';') + '}');
          document.documentElement.setAttribute('data-industrial-canvas', preferences.canvas);
          document.documentElement.setAttribute('data-industrial-mode', mode);
          document.documentElement.setAttribute('data-industrial-motion',getMotion());
          if(getMotion()==='off')motionController?.cancel();
        }
        if (view.canvas !== preferences.canvas || view.palettes !== preferences.palettes || view.mode !== mode || view.motion !== preferences.motion || view.effectiveMotion !== getMotion() || view.sidebarStyle !== preferences.sidebarStyle || view.workspaceColors !== preferences.workspaceColors || view.workspaceAccent !== preferences.workspaceAccent || view.colorSet !== preferences.colorSet || view.effectivePalettes !== palettes) {
          view = { ...preferences, mode, effectiveMotion: getMotion(), effectivePalettes: palettes };
          for (const listener of listeners) listener();
        }
      }
      function updateAppearance(next) {
        const updated = { canvas: normalizeCanvas(next.canvas ?? preferences.canvas), palettes: normalizePalettes(next.palettes ?? preferences.palettes), motion: ['full','quiet','off'].includes(next.motion)?next.motion:preferences.motion, sidebarStyle: normalizeSidebar(next.sidebarStyle ?? preferences.sidebarStyle), workspaceColors: normalizeWorkspaceColors(next.workspaceColors ?? preferences.workspaceColors), workspaceMarks: normalizeWorkspaceMarks(next.workspaceMarks ?? preferences.workspaceMarks), workspaceAccent: normalizeWorkspaceAccent(next.workspaceAccent ?? preferences.workspaceAccent), colorSet: normalizeColorSet(next.colorSet ?? preferences.colorSet) };
        if(next.sidebarStyle==='next')activateSidebar('next');
        if (JSON.stringify(updated) === JSON.stringify(preferences)) return;
        preferences = updated;setIdentitySet(preferences.colorSet);
        try {
          localStorage.setItem(PREF, preferences.canvas);
          localStorage.setItem(PALETTE_PREF, JSON.stringify(preferences.palettes));
          localStorage.setItem(MOTION_PREF, preferences.motion);
          localStorage.setItem(SIDEBAR_PREF, preferences.sidebarStyle);
          localStorage.setItem(WORKSPACE_COLORS_PREF, JSON.stringify(preferences.workspaceColors));
          localStorage.setItem(WORKSPACE_MARKS_PREF, JSON.stringify(preferences.workspaceMarks));
          localStorage.setItem(WORKSPACE_ACCENT_PREF, preferences.workspaceAccent);
          localStorage.setItem(COLOR_SET_PREF, preferences.colorSet);
        } catch { /* Changes remain usable in this session if storage is blocked. */ }
        refreshTokens?.();
      }
      const setWorkspaceColor=(id,color)=>{
        const colors={...preferences.workspaceColors};
        if(color===null)delete colors[id];else{const hex=normalizeHex(color,null);if(!hex)return;colors[id]=hex;}
        updateAppearance({workspaceColors:colors});
      };
      // The user's own choice replaces the id-derived mark; null hands the workspace back to AUTO.
      const setWorkspaceMark=(id,choice)=>{
        const marks={...preferences.workspaceMarks};
        if(choice===null)delete marks[id];else if(MARK_CANDIDATE_BY_ID.has(choice))marks[id]=choice;else return;
        updateAppearance({workspaceMarks:marks});
      };
      // The masthead reports the current workspace (or hover preview) colour; null returns to the palette.
      const setWorkspaceAccent=color=>{
        const hex=normalizeHex(color,null);
        if(hex===workspaceAccent)return;
        workspaceAccent=hex;
        if(preferences.workspaceAccent==='on')(refreshTokens??syncAppearance)();
      };

      const activityStore = createTokenActivityStore(ctx);
      // Secret terminal progress holds egg IDs and timestamps only; composer text never reaches it.
      const marathonStore = createMarathonStore();
      const useMarathon = () => React.useSyncExternalStore(marathonStore.subscribe, marathonStore.get, marathonStore.get);
      let marathonDirector;
      const playMarathon = (id, info) => marathonDirector?.play(id, info);
      // Workspace strips loop while a session works or has an unread completion. uiSession is a deferred
      // inject: without it the skin still loads and the strips stay static.
      const workspaceStatus = createStatusRelay();
      ctx.inject(['uiSession'], child => child.effect(() => { workspaceStatus.attach(child.uiSession?.sessionStatus); return () => workspaceStatus.attach(null); }, `${ID}: workspace activity`));
      ctx.effect(() => ctx.locale.register(NS, { zh:{...dictionaries.zh,...MODEL_DICTIONARIES.zh,...ACTIVITY_DICTIONARIES.zh,...MARATHON_DICTIONARIES.zh}, en:{...dictionaries.en,...MODEL_DICTIONARIES.en,...ACTIVITY_DICTIONARIES.en,...MARATHON_DICTIONARIES.en} }), `${ID}: locale`);
      ctx.effect(() => {
        const root = document.documentElement;
        const previous = { enabled: root.getAttribute('data-industrial-acid'), canvas: root.getAttribute('data-industrial-canvas'), mode: root.getAttribute('data-industrial-mode'), shell: root.getAttribute('data-industrial-shell'), motion: root.getAttribute('data-industrial-motion'), motionSet: root.getAttribute('data-industrial-motion-set'), chrome: root.getAttribute('data-acid-chrome'), height: root.style.getPropertyValue('--acid-header-max'), priority: root.style.getPropertyPriority('--acid-header-max') };
        const style = document.createElement('style');
        style.dataset.pluginCss = `${ID}/skin.css`;
        style.dataset.plugin = ID;
        ownedStyle = style;
        root.setAttribute('data-industrial-acid', '');root.setAttribute('data-industrial-shell','planar-v2');root.setAttribute('data-industrial-motion-set','accepted-r3');
        // Marathon chrome: graphite surfaces with colour as a signal, filled empty space, inverted
        // selection and tag-style labels (src/chrome.css). Keyed on its own attribute so it can
        // become a user choice without touching the rest of the stylesheet.
        root.setAttribute('data-acid-chrome','marathon');
        // The stylesheet keys the traffic-light band on the platform, so the attribute has to be
        // present before the first paint. The desktop host publishes one of its own; only fill the
        // gap. `navigator` is absent in the test sandbox, which mounts this effect without a page.
        if (root.getAttribute('data-platform') == null) {
          const platform = typeof navigator === 'undefined' ? '' : navigator.userAgentData?.platform || navigator.platform || '';
          root.setAttribute('data-platform', /Mac/i.test(platform) ? 'darwin' : 'other');
        }
        syncAppearance();
        root.style.setProperty('--acid-header-max', `${height}px`);
        document.head.appendChild(style);
        // Harness's home whale letters its code once, on the first click, using whatever font has
        // loaded by then; a canvas never triggers a web-font load itself. Load the cipher up front.
        document.fonts?.load?.('7px "Acid Cipher"').catch(() => {});
        // Host stylesheets are injected around the same time and carry each module's complete
        // class list, so the first resolution can already be correct. They may arrive slightly
        // after this plugin, so newly added <style> elements are watched too; a resolution that
        // gains modules triggers one repaint. Token streaming only adds text nodes and elements,
        // which are ignored here, so the expensive path is not taken on every keystroke.
        // Host stylesheets are injected lazily, one per module, as bundles load. The skin holds
        // the paint back until every module it was authored against has appeared, so a late
        // bundle only ever adds to a correct picture; an incomplete one is never shown.
        // A sweep is coalesced to one animation frame, and a rewrite re-parses the whole injected
        // stylesheet, so a burst of late bundles is throttled to one rewrite per second. The
        // trailing timer preserves the final insertion even after the startup retry has fired.
        let sweep = 0, trailing = 0, lastSweep = -Infinity;
        const queueSweep = () => {
          sweep = requestAnimationFrame(() => { sweep = 0; lastSweep = Date.now(); refreshStyles(); });
        };
        const hostStyle = node => node?.nodeType === 1 && node.tagName === 'STYLE' && node !== style;
        const observer = new MutationObserver(records => {
          if (sweep || trailing) return;
          const relevant = records.some(record => {
            const target = record.target?.nodeType === 3 ? record.target.parentNode : record.target;
            if (target === style) return false;
            return hostStyle(target) || [...record.addedNodes || [], ...record.removedNodes || []]
              .some(node => hostStyle(node) || [...node.querySelectorAll?.('style') || []].some(hostStyle));
          });
          if (!relevant) return;
          const delay = 1000 - (Date.now() - lastSweep);
          if (delay > 0) trailing = setTimeout(() => { trailing = 0; queueSweep(); }, delay);
          else queueSweep();
        });
        // characterData is not watched: token streaming rewrites text nodes several times a second
        // and never inserts a stylesheet, so those records were pure observer traffic.
        observer.observe(document.head, { childList: true, subtree: true });
        // Some bundles append their stylesheet to <body> instead of <head>.
        observer.observe(document.body, { childList: true, subtree: true });
        // A missing structural module must not leave the initial stylesheet blank indefinitely.
        // Explicitly retry once after the bounded four-second grace period.
        const settleTimer = setTimeout(refreshStyles, 4100);
        return () => {
          observer.disconnect();
          clearTimeout(settleTimer);
          if (trailing) clearTimeout(trailing);
          if (sweep) cancelAnimationFrame(sweep);
          style.remove();
          ownedStyle = undefined;
          for (const [key, value] of [['data-industrial-acid', previous.enabled], ['data-industrial-canvas', previous.canvas], ['data-industrial-mode', previous.mode], ['data-industrial-shell', previous.shell], ['data-industrial-motion', previous.motion], ['data-acid-chrome', previous.chrome], ['data-industrial-motion-set', previous.motionSet]]) {
            if (value === null) root.removeAttribute(key); else root.setAttribute(key, value);
          }
          if (previous.height) root.style.setProperty('--acid-header-max', previous.height, previous.priority); else root.style.removeProperty('--acid-header-max');
        };
      }, `${ID}: owned stylesheet and root attributes`);
      ctx.on('theme/change', syncAppearance);
      ctx.effect(() => {
        const onStorage = event => {
          if (event.key !== PREF && event.key !== PALETTE_PREF && event.key !== MOTION_PREF && event.key !== SIDEBAR_PREF && event.key !== WORKSPACE_COLORS_PREF && event.key !== WORKSPACE_MARKS_PREF && event.key !== WORKSPACE_ACCENT_PREF && event.key !== COLOR_SET_PREF && event.key !== null) return;
          try {
            preferences = { canvas: normalizeCanvas(localStorage.getItem(PREF) ?? config.canvas), palettes: normalizePalettes(JSON.parse(localStorage.getItem(PALETTE_PREF))), motion: ['full','quiet','off'].includes(localStorage.getItem(MOTION_PREF))?localStorage.getItem(MOTION_PREF):'full', sidebarStyle: normalizeSidebar(localStorage.getItem(SIDEBAR_PREF)), workspaceColors: normalizeWorkspaceColors(JSON.parse(localStorage.getItem(WORKSPACE_COLORS_PREF))), workspaceMarks: normalizeWorkspaceMarks(JSON.parse(localStorage.getItem(WORKSPACE_MARKS_PREF))), workspaceAccent: normalizeWorkspaceAccent(localStorage.getItem(WORKSPACE_ACCENT_PREF)), colorSet: normalizeColorSet(localStorage.getItem(COLOR_SET_PREF)) };
            setIdentitySet(preferences.colorSet);
            if(event.key===SIDEBAR_PREF||event.key===null)activateSidebar(preferences.sidebarStyle);
            refreshTokens?.();
          } catch { /* Keep the last usable colors after malformed external data. */ }
        };
        window.addEventListener('storage', onStorage);
        return () => { window.removeEventListener('storage', onStorage); listeners.clear(); };
      }, `${ID}: palette storage subscription`);
      ctx.effect(() => {
        let dispose = ctx.theme.overrideTokens(ID, tokenOverrides(preferences.canvas, effectivePalettes()));
        refreshTokens = () => {
          const next = ctx.theme.overrideTokens(ID, tokenOverrides(preferences.canvas, effectivePalettes()));
          dispose();
          dispose = next;
          syncAppearance();
        };
        return () => { refreshTokens = undefined; dispose(); };
      }, `${ID}: theme layer`);

      function ModeIcon({ value }) {
        const paths = { paper: 'M8 1v2m0 10v2M1 8h2m10 0h2M3 3l1.4 1.4m7.2 7.2L13 13M3 13l1.4-1.4M11.6 4.4 13 3', night: 'M12.8 10.5A5.7 5.7 0 0 1 5.5 3.2 5.7 5.7 0 1 0 12.8 10.5Z', adaptive: 'M2 2h12v9H2ZM5 14h6m-3-3v3' };
        return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, 'aria-hidden': true }, value === 'paper' ? h('circle', { cx: 8, cy: 8, r: 3 }) : null, h('path', { d: paths[value] }));
      }
      function AppearanceFooter({ wide, t }) {
        const state = useAppearance();const [paletteOpen,setPaletteOpen]=React.useState(false);
        const tokens=React.useSyncExternalStore(activityStore.subscribe,activityStore.getSnapshot,activityStore.getSnapshot),sys=sysStatus(tokens);
        const [pinned,setPinned]=React.useState(false),drawer=React.useRef(null),bodyId=React.useId();
        const [rail,setRail]=React.useState(document.documentElement.getAttribute('data-acid-sidebar')==='next'),transition=React.useRef(null);
        React.useLayoutEffect(()=>{const root=document.documentElement,sync=()=>setRail(root.getAttribute('data-acid-sidebar')==='next');const observer=new MutationObserver(sync);observer.observe(root,{attributes:true,attributeFilter:['data-acid-sidebar']});sync();return()=>observer.disconnect();},[]);
        React.useEffect(()=>()=>transition.current?.finish(false),[]);
        const changeDrawer=open=>{const area=drawer.current?.closest(moduleSelector('.wtg9ga_footArea'));if(open){if(area?.dataset.acidClosing)transition.current=activeAcceptedMotion?.reopenSurface(area);setPinned(true);}else if(area&&activeAcceptedMotion)transition.current=activeAcceptedMotion.closeSurface(area,()=>setPinned(false),'menu',true);else setPinned(false);};
        // NEXT: palette, day/night and the native "More" live in a bottom drawer.
        React.useLayoutEffect(()=>{const area=drawer.current?.closest(moduleSelector('.wtg9ga_footArea'));if(!area||state.sidebarStyle!=='next'||!rail)return;area.setAttribute('data-acid-drawer',pinned?'open':'closed');if(pinned)transition.current=activeAcceptedMotion?.mask(area,{kind:'menu'});return()=>{transition.current?.finish(false);area.removeAttribute('data-acid-drawer');};},[pinned,wide,state.sidebarStyle,rail]);
        const modes=h('div', { className: `acid-mode-switch${wide ? '' : ' acid-mode-switch-rail'}`, role: 'group', 'aria-label': t('canvas') },
            ...['paper', 'night', 'adaptive'].map(value => h('button', { key: value, type: 'button', 'data-appearance-option': value, title: t(value), 'aria-label': t(value), 'aria-pressed': state.canvas === value, onClick: () => updateAppearance({ canvas: value }) }, h(ModeIcon, { value }), wide ? h('span', null, t(value)) : null)));
        const palette=h('button',{type:'button',className:'acid-palette-shortcut',onClick:()=>setPaletteOpen(true),'aria-label':t('palette')},h('span',{className:'acid-palette-swatch','aria-hidden':true}),wide?t('palette'):null,wide?h('span',{'aria-hidden':true},'↗'):null);
        const dialog=paletteOpen?h(NativeDialog,{title:t('palette'),onClose:()=>setPaletteOpen(false)},h(CanvasRow,{t,prefix:'acid-dialog'})):null;
        if(!wide||state.sidebarStyle==='classic'||!rail)return h('div', { className: 'acid-footer' }, h(TokenActivity, { wide, t, store: activityStore, useAppearance }),modes,palette,dialog);
        return h('div', { className: 'acid-footer' }, h(TokenActivity, { wide, t, store: activityStore, useAppearance }),
          h('div',{ref:drawer,className:'acid-drawer',onKeyDown:event=>{if(event.key==='Escape'){changeDrawer(false);event.currentTarget.querySelector('.acid-drawer-handle')?.focus();}}},
            h('button',{type:'button',className:'acid-drawer-handle','data-state':pinned?'open':sys.alert?'alert':'idle','aria-label':`SYS — ${t('sys.label')}${sys.alert?` · ${sys.alertText}`:''}`,'aria-expanded':pinned,'aria-controls':bodyId,onClick:()=>changeDrawer(!!drawer.current?.closest(moduleSelector('.wtg9ga_footArea'))?.dataset.acidClosing||!pinned)},
              h('span',{className:'acid-drawer-label'},!pinned&&sys.alert?`SYS ! ${sys.alertText}`:'SYS'),
              h('span',{className:'acid-drawer-grip','aria-hidden':true}),
              pinned?null:h('span',{className:'acid-drawer-meter','aria-hidden':true},...[0,1,2].map(k=>h('i',{key:k,'data-on':k<sys.level?'':undefined}))),
              h('span',{className:'acid-drawer-chevron','aria-hidden':true},pinned?'⌄ CLOSE':'⌃')),
            // Colours moved to the masthead's 01 COLOR SYSTEM; the drawer keeps system things.
            h('div',{id:bodyId,className:'acid-drawer-body'},h(DrawerTools),modes)),dialog);
      }
      function CanvasRow({ t, prefix='acid' }) {
        const state = useAppearance(), palette = state.palettes[state.mode], scheme = makeScheme(state.mode, palette);
        const presets = useMarathon().unlocked ? { ...PALETTE_PRESETS, rampancy: MARATHON_THEME } : PALETTE_PRESETS;
        const setPalette = colors => updateAppearance({ palettes: { ...state.palettes, [state.mode]: colors } });
        return h('section', { className: 'acid-appearance-settings', 'aria-label': t('palette') },
          h('div', { className: 'acid-setting-row' },
            h('div', null, h('label', { htmlFor: `${prefix}-canvas` }, t('canvas')), h('p', null, t('canvas.description'))),
            h('select', { id: `${prefix}-canvas`, value: state.canvas, onChange: event => updateAppearance({ canvas: event.target.value }) }, ...['paper', 'night', 'adaptive'].map(value => h('option', { key: value, value }, t(value))))),
          h('div', { className: 'acid-setting-row' },h('label',{htmlFor:`${prefix}-motion`},t('motion')),h('select',{id:`${prefix}-motion`,value:state.motion,onChange:event=>updateAppearance({motion:event.target.value})},...['full','quiet','off'].map(value=>h('option',{key:value,value},t(value))))),
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',{htmlFor:`${prefix}-ws-accent`},t('wsAccent')),h('p',null,t('wsAccent.description'))),h('select',{id:`${prefix}-ws-accent`,value:state.workspaceAccent,onChange:event=>updateAppearance({workspaceAccent:event.target.value})},...['on','off'].map(value=>h('option',{key:value,value},t(`wsAccent.${value}`))))),
          h('div', { className: 'acid-setting-row' },h('div',null,h('label',{htmlFor:`${prefix}-sidebar-style`},t('sidebarStyle')),h('p',null,t('sidebarStyle.description'))),h('select',{id:`${prefix}-sidebar-style`,value:state.sidebarStyle,onChange:event=>updateAppearance({sidebarStyle:event.target.value})},...['next','classic'].map(value=>h('option',{key:value,value},t(`sidebarStyle.${value}`))))),
          h('div', { className: 'acid-palette-head' }, h('div', null, h('strong', null, `${t(state.mode === 'day' ? 'paper' : 'night')} / ${t('palette')}`), h('p', null, t('palette.description'))), h('button', { type: 'button', 'data-palette-reset': true, onClick: () => setPalette(DEFAULT_PALETTES[state.mode]) }, t('reset'))),
          h('div', { className: 'acid-palette-presets', role: 'group', 'aria-label': t('palette') }, ...Object.entries(presets).map(([key, colors]) => h('button', { key, type: 'button', 'data-palette-preset': key, 'aria-pressed': JSON.stringify(palette) === JSON.stringify(colors[state.mode]), onClick: () => setPalette(colors[state.mode]) }, h('span', { className: 'acid-preset-dot', style: { background: colors[state.mode].accent }, 'aria-hidden': true }), t(key)))),
          h('div', { className: 'acid-palette-fields' }, ...['accent', 'signal', 'surface', 'text'].map(field => h(ColorField, { key: field, field, prefix, value: palette[field], t, onColor: color => setPalette({ ...palette, [field]: color }) }))),
          h('div', { className: 'acid-palette-preview', style: { background: palette.surface, color: scheme.text }, 'aria-hidden': true }, h('strong', null, 'Aa / 0123'), h('span', { style: { background: palette.accent, color: scheme.variables['--acid-accent-fore'] } }, 'DS'), h('span', { style: { background: palette.signal, color: scheme.variables['--acid-blue-fore'] } }, '01')),
          h('p', { className: 'acid-contrast-note', role: 'status', 'aria-live': 'polite' }, `${t('contrast')} ${scheme.contrast.toFixed(1)}:1`, scheme.adjusted ? ` · ${t('adjusted')} ${scheme.text}` : ''),
          h(TokenActivitySettings, { t, store: activityStore, prefix }));
      }

      ctx.effect(installComposerMenuClearance,`${ID}: native composer menu clearance`);
      ctx.effect(()=>{motionController=installSkinMotion(getMotion);const onReduce=()=>syncAppearance();reduce?.addEventListener('change',onReduce);return()=>{reduce?.removeEventListener('change',onReduce);motionController.dispose();motionController=undefined;for(const row of document.querySelectorAll('[data-acid-ordinal],[data-acid-ws-color]')){row.removeAttribute('data-acid-ordinal');row.removeAttribute('data-acid-ws-color');row.style.removeProperty('--acid-ws-id');}};},`${ID}: retractable motion`);
      // Dot-matrix motion belongs to the Marathon chrome: event-driven, idle when nothing happens.
      let dotMotion;
      ctx.effect(()=>{dotMotion=createDotMotion({getMotion,statusSource:workspaceStatus});return()=>{dotMotion.dispose();dotMotion=undefined;};},`${ID}: dot-matrix motion`);
      ctx.effect(()=>{marathonDirector=createMarathonDirector({getMotion,getScope:()=>marathonStore.get().scope});const dispose=installMarathonProtocol({store:marathonStore,director:marathonDirector});return()=>{dispose();marathonDirector=undefined;};},`${ID}: secret terminal protocol`);
      ctx.effect(()=>{if(getMotion()==='off')return;const intro=document.createElement('div');intro.className='acid-intro';intro.setAttribute('aria-hidden','true');intro.innerHTML='<div class=acid-intro-name>DEEPSEEK<span>HARNESS</span></div><div class=acid-intro-bar></div>';document.body.append(intro);const timer=setTimeout(()=>intro.remove(),1250);return()=>{clearTimeout(timer);intro.remove();};},`${ID}: opening sequence`);
      const register = (name, id, Component, extra = {}) => ctx.slots.inject(name, () => ctx.slots.register({ name, id, locale: NS, ...extra }, Component));
      register('shell.overlay', 'industrial.masthead', props=>h(Masthead,{...props,tokenStore:activityStore,updateAppearance,hostRpc:(method,payload)=>ctx.connection.rpc.call('/api',method,payload),statusSource:workspaceStatus,dots:()=>dotMotion,useAppearance,setWorkspaceColor,setWorkspaceMark,setWorkspaceAccent,getMotion,paletteSettings:CanvasRow,setSidebarStyle:sidebarStyle=>updateAppearance({sidebarStyle}),motion:()=>motionController,toggleSidebar:()=>ctx.layout.toggleSidebar(),goHome:()=>ctx.layout.selectPanel(null),pickWorkspace:id=>ctx.uiWorkspace.openWorkspace(id).catch(()=>{})}), { order: -1000 });
      register('conversation.hero.brand.mark', 'industrial.hero', HeroMark, { priority: -50 });
      register('sidebar.footer.action', 'industrial.signature', AppearanceFooter, { order: 1000 });
      register('settings.header', 'industrial.settings-header', SettingsHeader, { priority: -50 });
      register('settings.general.item', 'industrial.canvas', CanvasRow, { order: 12 });
      register('settings.general.item', 'industrial.marathon', props=>h(MarathonSettings,{...props,useMarathon,store:marathonStore,play:playMarathon,applyTheme:()=>updateAppearance({palettes:MARATHON_THEME})}), { order: 13 });
      installModelControls(ctx, useAppearance);
    }

    return { inject: ['slots', 'locale', 'theme', 'layout', 'uiWorkspace', 'connection'], apply, syncCaptionProbe, createDotMotion, dotRateLevel, dotRingEnergy, tokenOverrides, workspaceContext, formatWorkspaceIndex, normalizePalettes, normalizeCanvas, resolveMode, makeScheme, contrast, DEFAULT_PALETTES, PALETTE_PRESETS, installModelControls, modelControlSnapshot, effortSelection, modelPopoverPlacement, effortVisual, selectionIdentity, createMaxEpisode, acceptedDuration, ACCEPTED_MOTION, rankWorkspaces, moveInOrder, workspaceNumbers, markWorkspaceReorder, migrateIdentity, MARATHON_EGGS, MARATHON_FINALE, MARATHON_SEQUENCE, MARATHON_SEQUENCE_WINDOW, MARATHON_THEME, MARATHON_PREF, MARATHON_SCENES, normalizeMarathonText, matchMarathonKeyword, normalizeMarathonState, advanceMarathonSequence, createMarathonGate, createMarathonStore, recordMarathonTrigger, installMarathonProtocol, workspaceActivity, createStatusRelay };
  }
});
