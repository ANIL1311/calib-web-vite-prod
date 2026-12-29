const CURRENT_USER = window.portalContext.user;
    const CURRENT_ROLE = window.portalContext.role;
    const CURRENT_DESIGNATION = window.portalContext.designation;
    const CURRENT_IS_ADMIN = window.portalContext.isAdmin;
    const CURRENT_HAS_FULL_ACCESS = window.portalContext.hasFullAccess;
    const CURRENT_HAS_SALARY_ACCESS = window.portalContext.hasSalaryAccess;
    const SESSION_TOKEN = "signed-in";
    const APP_NAME = window.portalContext.appName;
    const LOGO_URL = window.portalContext.logoUrl;
    let INVOICE_SIGNATURE = null;

    INVOICE_SIGNATURE = window.portalContext.invoiceSignature;
    const NABL_LOGO_URL = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAkACQAAD/4QCSRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAIdpAAQAAAABAAAATgAAAAAAAACQAAAAAQAAAJAAAAABAAOShgAHAAAAEgAAAHigAgAEAAAAAQAAAHigAwAEAAAAAQAAAJwAAAAAQVNDSUkAAABTY3JlZW5zaG90/+0AOFBob3Rvc2hvcCAzLjAAOEJJTQQEAAAAAAAAOEJJTQQlAAAAAAAQ1B2M2Y8AsgTpgAmY7PhCfv/iAihJQ0NfUFJPRklMRQABAQAAAhhhcHBsBAAAAG1udHJSR0IgWFlaIAfmAAEAAQAAAAAAAGFjc3BBUFBMAAAAAEFQUEwAAAAAAAAAAAAAAAAAAAAAAAD21gABAAAAANMtYXBwbAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACmRlc2MAAAD8AAAAMGNwcnQAAAEsAAAAUHd0cHQAAAF8AAAAFHJYWVoAAAGQAAAAFGdYWVoAAAGkAAAAFGJYWVoAAAG4AAAAFHJUUkMAAAHMAAAAIGNoYWQAAAHsAAAALGJUUkMAAAHMAAAAIGdUUkMAAAHMAAAAIG1sdWMAAAAAAAAAAQAAAAxlblVTAAAAFAAAABwARABpAHMAcABsAGEAeQAgAFAAM21sdWMAAAAAAAAAAQAAAAxlblVTAAAANAAAABwAQwBvAHAAeQByAGkAZwBoAHQAIABBAHAAcABsAGUAIABJAG4AYwAuACwAIAAyADAAMgAyWFlaIAAAAAAAAPbVAAEAAAAA0yxYWVogAAAAAAAAg98AAD2/////u1hZWiAAAAAAAABKvwAAsTcAAAq5WFlaIAAAAAAAACg4AAARCwAAyLlwYXJhAAAAAAADAAAAAmZmAADypwAADVkAABPQAAAKW3NmMzIAAAAAAAEMQgAABd7///MmAAAHkwAA/ZD///ui///9owAAA9wAAMBu/8AAEQgAnAB4AwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAgICAgICAwICAwQDAwMEBQQEBAQFBgUFBQUFBggGBgYGBgYICAgICAgICAkJCQkJCQsLCwsLDAwMDAwMDAwMDP/bAEMBAgICAwMDBQMDBQwIBwgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDP/dAAQACP/aAAwDAQACEQMRAD8A/fyiiigAoqG4uILSCS6upEhhiUvJJIwVEVRkszHgADqTXgH/AAnXjb4smS1+EOzR/DjAq3jG/g837RhsN/Y9k+PPGAcXU+2HODGk65wAet+LfHHg/wAB6Y2seMtYs9HtF4El3Kse9uyRqTudz0VEBYngAmvM5fjD4j1yJG+G/wAP9e1tJSPLvdTWPQLDbuwXY35W8K4+YFLNww6HmuYsLb4T/Ci7uPEevWOp6h4tnu/sTX+oqda1u53ymK3dHgMy2ltcsuYIx9niyQvlo3yjndY/aA8X6t4W1TxP4ZtNH8L2On/2fcCXxHOk9y2n6lEXgvTaw3FvCqs4aNU+2Fy0ci7RInlsDsdzbeK/jPrOrXfhiGbwRouu2aLPJZfaNR1Z0gkxsdgY9OJ6rkrkAkAnkZtx6X+08sgaXxL4FkTui+H9UjPt851Z/wD0GvIbZvEHii3tNV8Z+IdVTXdK1XwvqFpFEtrZPa2XiNYbVkCwwBwrSyXluRI7E+VycgGrVldePtJ8XW3hTxRrHiKW4v8Axhdw2k0MU8Fs2lfYri5gSS5lQ2zvIbcMFt5WKlyCkSjYgOx7Hfav+0Fo6edF4c8MeIo44yXW11W7025kcdoop7SeLnn79wo9+9Qf8L30XREj/wCFl6FrfgbewRrnVrZJtOViQAX1LT5Lm1iUk4Vp5Is+grl/hfrvjzXfiHc6ZrD+IdDtdL0ay1G80bWzo93vfU5LiO38u5sQ8y7Ps0ocSSA5A+XByde2+MWv/wDCSS6HqfhZtR0+4vNXt7afSZvPult9IuFtrm4vLG4SErEHdUUwyzPIWUpFhhQI9207U9O1iyi1LSbqG9tJ1DxT28iyxSKeQyuhKkHsQavV8mT6R8MrzSZPij8DPEB8OXd9dWsVzcaFGJ9PlnuJ1iB1bRmKR5DuBPJsiuUXJ8xcGvSfDvxS1HT9dt/A3xY0+Lw9r15I0Wm3cEjS6RrBUbv9DuHCtHPt5a1nCyDnyzKoL0BY9qooooEFFFFAH//Q/fyq15eWmn2k1/fzJb21tG0s00rBEjjQbmdmOAAAMkngCrNfPHiqJ/jF47l+HIUt4M8LyQT+JyyK0OqX7Ks9ro2SeYolKXN4u3DBoYjlXlAAKVlp138f508Q+KIpLT4bQsJdL0edTG+v7CHS/wBSRv8AlyON1tasMSriWYEFY17nx/4hmHw8PijwTrlvZadaq1w93bC1bz7aKNwkNrcXR+yQeZMI1M8yvEse7pkOvzvrA8WeJ/iP4j0DR/En/CR+EtGnK634PYxJealC+13is5pHAaGBi8UkSiGGTyzauzP5rj3D4LQ+J7DwpaW8usabrmgRTXYs7pI7i2ubazWVxb2MkExkYSWYAt5PNk8wFCHG8Ggo8E+D3hfxT4m0zUpI/sEWjeJkj0rXL7QblNS8zWLODzZtfhudTikiuUnc/ZJUMUu10X5pFQsvr0Xhr4Z/CPwlYW/xN1bRrfT9O0g+H8XSwwW+o2Ubq9uJ7aUu0twuHwsZILSSFUG4BamvfFTXfG0NxH8M7ldI8L28wtLnxg9v9q+0TGcQNBolpgrcHdlDdyj7OjY2LMN23l/Aeh6W1xcan4S0tLjxQ11bXFzrOo3h1XVprRr0wOt5Pdwq9tG8IW4hityI2QMIQAoLAHX6b8QvCcenwzeDPAXivxQiR2tpHdHSvs800Fo5mtP9I12WyaaOF3LxOXbaxLKdxJrWuPi9r7lXuPhT4pna2cyKi3HhuSWN1BUsEOrZDAMQcHODjvXmfiS28MeGdW028+KHjzRtGutMuYLmJL3WJL6a+kgmjnluIra8KNZtIY1Uw2u5UUkBiPlriNR+JP7Put+J9dvNO+JGm2Z1yOMNHd6XdxwxyRzeYJftEnlRMCRzuBDEDnGQQLH0JJ8avh7oV7Lf+MdM1jwXc6hHBFPfaxpc8NthC4hSbUoFms1KF2xvnwM9cGsyH4GfDrxPD4j13RdTe9j8X6VbWj6lBcfa53kima4F19sLt5gYiALFxEqxAKNrkV5/oeh+ILOy1DxP8E/E+j+K7KS5vboafp95Eba4juJnvZISkRaHzVuFWBZMg+RLIp2sqtTx4Z0LR5Y9csNQn+HvjjXb82lm+m2Jgh1LYyj7RqOih3gmh8xmBuZFilEbKPMjdsEA4bUfBa6Poy3XirboHiGyij1bV9V8PWTRz6X4ftJfsuiaVBYxm7DicwI72rNLCrpcOp3iJq918O+K7L4paZe/Cv4z+HooNTa3hW8jCvLps8k0SzpFHcjiC/iRlke2EhlhOHikkQCWt3wT8VpdU1C38H+OI7TSfEGp2xn0jULGUT6Rr1qEEi3Ol3LfeYIwke2f94gyymWIeafCPil8OvELv/wiKarLYeEtLudMu4LkQzvrWoeILuPUBdTWLRlfPuy89vdRSu5jt7iIPt2xtgA9r8OeIPEHwv8AEdl8OvH97NqmjarL5HhnxHcHdK8mCy6VqbgAfaQoPkTnAuFBDYmX959AV87+HJU+IOgap8FPjN9gu/ECafDc3dvbSlpJLG4Yi2umZVQR3cUiYkaHhZVWWPYroq9F8KfE+uCfUvhj45uftPijwsIs3hTy/wC1dLn3Cy1JVyRucI0VwBws8cmAEZMgmezUUUUCP//R/b74n+MZvAfgfU/EdjaHUNRjWO20yxDBDd6jdyLbWVsGPC+bPIiFuwJPasXwp8PtR8F/C5/B3h3Ult/EM9rdTTaxNH9oMus3u6W51CWNiPMLXLtLsJAxhBhQAMTxtbt4r+MXgfwr9oK2Xh+K+8WXsKEfvJ4VXT9OjlGQdhe5nnXggvbjuBXlfxB8c60/xoaz0zVX0pNLSy0OzjiKreXN1qMkU93LBa3dtJb6hCitaiaOKeKeFY5mB5XINIu6F8IdY1D4lSN4nbUNQ0LTV1ZtMnuGW3fS5ri4s3hk0+8iEV0085juJJ5CWRVYRIwQsJL/AMVPE1r4wvNX8KXk9xafD/wt5Y8Y30GVbUJ5lUro0cyspjiVHSbUJcqBGyRbsPLt9R8ceKvFngL4Z32r3a2ms+Jv3djpsVpE9rb3mo30y2tihjlllMatNInmZlbauTnivH/DHhTXND1XQ/Amg6vLZ6Tp6XQv7uOVPt17qiyC41W9u45VnSVbuSXIEsIAyzK6bog4M5Z/+EY8T+F7Lx149vL618Labp8+nLaw2iWMqX1xOlq2l6XHZIl28aSw+Ulu6mTzAqtudSI/UND8CeM/HlmsniYzfD/wrIXeDwtoUq2eoTq7k+Zqmo2pDRu4+ZoLNk2kkSTS5KjnvDuo+DdSaT48+MpbXRvA/hrzbXwXaTwrb28FuhMEurJCPvTXpylmFXcLfb5a7p3FeUeJv+Ci/wAL/h/8Srr4e/FLwz4k8JQNBDc6fqV7ao6z206FknmtY3M8CuQdi7HcdJFjYMoAPZrefw3oGpT/AA2/Zv8AC+kDWLR/K1bWBbKul6O7Rg772ePbJe3hG0i2SQyNkNNJECGOyfgAdMU+J/DXifUofH7Ye48RXrm5TUT8uba/sQyQPZ/LiOCMR+QCWhZHLM3893wn/a3+Mf7MPxI1K90g3N34Y1u/fVptB1QSxW17a3rGaK7t/MXdC80TK6TRjDjaWDqAK/XPWv8AgqH+z9afCRfHmjNdXniWYeTF4WkUx3aXWOfOmAaJYB181Sdw4C7sqAGme72+mfDrx74kh8KfFHwxB4N+JMKSS2d5psz2VxexQkh7rRtYtfImmi+bdJAzCSPcPOi2lWax4si1vwLZHT/i8W8ZeAjKjt4hESxalpSxMGjGrQ2wRbi15ZZLmFF2qcTRFC8lfhN4J/ay8f8Ajv8Aah8OftA/F+e/vNB8I3Ul3cW2mwSS2ekWM6PAqwwqdqBpJI0LuQzsV3MTiv1t+Df7f+mfHTxHr8Ph34da43gzQYI31DVgYrq6gW4LKjzabBvdoyFbeIHmdQMlSM4AZ6pafD+K20YeFPHd5c3fhyWNItLvrNkaWe9iWGTSbrRVsN1zDPbW9vLJIwRQg27DJFGWHf8Aw88T6l4x0+8+H3irUgninR7aC6tdbsoYlOo6VeKVtNZshMkkaPKm+KdQpEUwcBfLaMt5/wCGofDml6vpfgnw7rIk8F+JjNrHgDVtNeOd9J1KKFzeaZbyzLLD5bwSSy2sbowEf2mEgIka1yZ8RXum+F9J8f3cg/4ST4cI17eWNq0CXB0BgkWr6fPaWyLDEsMIjuYIXcStLCp8uIDZQBX8QTa58P7+x8Qw2L2enRalqv8AY+62865/tS1vfskCXVwryajeNrkC3Hmv5M2wvbMF3Rlm9j+IutWknhzw1+0Z4cW4X/hGUNzqUOwpPJoF3tXVrW4iYbhJa7FuTGwDLLbbOCWr0bX/AAtea5qtt4o8IXGnWN5dWiwtrNxA1/dQ2pO9UsI3dYYi4YsXOVJCl45AAAeDdC0HQoNZ+Hh1mTW53ebUrqG78szpFq0krSeZ5SpGRLOs74VVC7sbQNuQD0qGaK5hjuLdxJFKodHU5VlYZBB7gjpUteK/AKfU7f4fJ4S1uQzX/g6+vPDckrHLywabMYrGZ/mY7prPyJTuOSXyete1UEn/0v2J8D2El/8AGz4l+LJnV1todB8N26gfNGtnayalKM/7bakOP9kV8s2fjf4px/E3UvDWix+JbG81jW7x7eKU2drazRz3E5hulTUrCeTybOCBLe8NssqjfDIjnzMH33Rx4zkuvi6ngry11NvG1ou52SNxbf2Fo/nmFpY5IxL5e7yzIjKGxkHGK4b4V+JrweEvBXhi0uvFk/ie60PTLxbWdV/s9ogsSXEr3v2VlS2Qk4JKySLgRguQAFHoXxavm/4TTwJY6xewWtn4etNZ8Zai0sjRxSHSLRLGIPIqcRpNqKzEmM4MYYLkYrylbDWLf4P+JD4cmex1rxdeWXhe0lEyTSWb388dnPcRy2qQW5Cwym4V4EySpdmduF9U+LMkkfjksr20R/4RO6hSS8YxQIlzq1hHcFpVim8v5dv7wxOqHDMpUGvNYdQ+2aZ8KPsl/Hf2MvxKCmWDUZ9VTyv7D1GeKN7yeKFnKzBOPLAVsJywJIHQ7X4C+DtM8ZeHPD/xM8YOupatYRyWWn6V5bR6b4ZksnNnPZWVq+f39u8LQvdyZlfDbDHGwjHwv/wVx+D51Xwj4Y+Nel2gefRJzo2qzIvz/Y7omS1eQ/3I5wyDnhph68fZXin41eAf2XfEvjpPiXeR6VoGqGHxRoYQAzXtzeDyNTsrWAYMky3ES3L4/wCfos7KoJH4lftAftWfG39tjxna/DjwTpt5beH7u6VNM8M6eTJJdOpys99IoAkZfvndiKIDd1BcgLc/QD9kH4bfCf8AbE/Y90rwX8ULAXuqeC7u70SDUoWEep2MfE9q0E5BPliKVVVHDRHy8FDt48e0D/gkR4jHxPms/E3i+BvAVv5c0d7aRldUulZjutvJcNHC6qPmlLOvzKVVjuVfub9g79knXf2YPB+q3Xi3V/tev+Khay32n2xBsrL7MH8uNXI3SSjzWEjjCdlBA3N98UCufiX/AMFGPD/w+/Z1/Z08K/Az4U6VBolp4l1g3d95WGnvINNi3M1zK2ZJWaaSFtzE42BRhcCvf/8AglX8NofCX7Os/jWaIC+8aarPcmQjDGzsSbW3TryBIszg/wC3jtWb/wAFGP2Q/iH8frXSviH8Or5tQ1DwxYyW3/COSbVFxHJIZZJrSQ/8tz8qsjkB1RdpDDD/AJofsyft3/Fn9mG4j+H/AIrs5de8JWErwy6Le5gvdObeTILWVxujIcktDICuc42Ek0D3R+xH7Vvgm38CaBb/ABL+F7T6b4rbxDp1/DpFmUFlrV5ZMbqUyWz/ACpP9jhuN80BjlkjDI5dTgdBq2madbfGzRPElr5Vtpvi60juEPlylroXSi3uIvJjhnWVh58bNKWgMKyE7jGJd1DwD8Yvh1+1R4wtPGXgO5nvtB8E+Hru6mW4heAwaxrIa2jjkRjgzW9pDcq2NyYuAVY1Wsbmd/hD8Jp7u5WC8l8F6TLJH509tqOoSC3tGNnYiKWNZJ3c/wCpkDI5KqwCkkAz0H4cR63rfwBtdHXUGtNa8G3N/oIvlv5LFUk8PXk+li4mmMc4cGGLzWSaKSN2I3L0Ycf8HLptD8e+HrOTUdInFzpVzo92tlot5pVzdX+yO/t76aW9kL3QuYre7kSURhXIkYSOQQPafht9htdH8b5tTdWq+Ktad7eKLzWlLyh5VEePmLSFsjua8H0fUPG198ZfC2ueKrKe0bWvFN/BHFe6ObeSCy07S9cXTo4L3cVZGgk88qyiYSSygsI/3Sgj3DwG0+lfGr4m+HW2i2vU0HxHABwd97ay6dPn8dNU/jXuleAaU0g/ai8TopOw+BPDxcdgw1TVwv4kFq9/oEz/0/2M8AXqWnxc+KPhZojHI9xoviBXPSWLUNOWwyv+6+muDxXmnw8+Evi64v8AT4PE/wDbej6N4eudXtooE8SX6R39vHetHprCxtJUjSEQIsih5DhW2GMg5X0bxJJZ+FPjx4V1+aMxx+MdKvPDMs4Bw17ZE6np0THOAPJGoY4yWIFeZfGPX/jVYeL9a8NeEpdXltrrTLbVNBGj2mnHNyr/AGa5tL+e8mWUWvmiAs9tGJYxcs5lCR4AUdj8YbSM/ETwlFdm5jtPFWj+I/B/n2zRq8VzfW8OowFTKrpvKadMqbkZdx5BBwfOdUmtPCvwsu7jTI7y5g+H9/pHirN7B5N8LS3nDanEts8Vu22C1S4jidYxHt/dR/6oqPYvH1jF4r+HV5p/w5v7fVfEPhC4tbvTTJdG6P8AaullLmO1uLhmZ986AxTFn37JSW+9zxvhG/v9a17S/Fmh2Woaj4A1TR7q6e4kl0xoreXVJvtF1bPD8l3thYMJlcPJ5gCLt2SLIB0Nj9pDwl8AvFfwvvPG3xx0W013w94as5dTiuCHM0aOo/49pYWWQGY7FAVsMduelfzFeEfin8UPhp4r1vxH8ExqHhCHV55PKhs4jO8NoZGeG2E86SSMqKQCc5bGWzX9LPhPTdO1Dwtr37MvjK4a9s59HuY/D18xGNU8M3KeVAYphkPcWCyJBMR82BDOf9aMep/BTxAniv4aaHqt1CkWp28LadqsYQKYtT02RrK/jx1+W4ikAz1GD3oDY/mnH7dX7Yei3UK6h481RCpWTyrq1tQXQN/twZIOCM1+8nxr/acs/DP7Htx8f/CN1FHea1olq+jMdr+XqGoqsaLsbcGe3dnZkIPMbBhgGvjz/grn8JW1Xwb4V+Mum2oebQ7ltG1KVF+cWl5mS2eQ4+5HMrIMnhphj71fkd4j+Nni/wAQfs9eE/glfQSjRPDmuajqNvdEt5cxmjQxwcjBaBpZ2yD92ZRgdWB7nra/t6ftmaqXey8c37hT8wttPsiFz0zttzj2rzC28ca146+L+l/Eb9onSNR8XaaJ4f7cEcH2Ge4s4wQzGS2SIF41O7LEFgoUsByP3X/4Je/Du38J/sxWniKeAC78Xapeam7so3GGJhZwqDjO0CFnAPdye9fVfx+WLVfBln8PfNMT+OtXsvDzBCVd7SdjcakqkA4JsILnk8fnQK5zfijTPCHwk/Z81Gx+DOh2ejLqdhFYaDaWVukHnajq+yzsGkB2l3aWZDI0hLEAljmlufCOman4l0PSYmnFv4CFhZjzrO3ltUa3gjuWlhnt54ry3doisZMpMBAx5UgLbqeq6/Z+OPHMevQRyT+DfhxdmG0+ytHt1fxRMTZJDBuZUaOwEjREs6p9pkOWX7OxryWWy8apZaxYX92bfxj8Qr0+GNOuGuZZNQt45kVtWnuIIGFpiwtYmltnhG1CVj3FnZ5QEesfC3UPDth8B5/F/j28/sfS/F2o6v4hkme9e0KW2t6jPeWYF1E8bRk28kQBV1x0zXGfCz7N4v8AH3hPULeDU0s7K0v/ABFaSzeI7zX7J47i0t7S1w13PIyTbL64Rl2qFMbYJDAn6M8WWvivw94QTR/hzpEF8lrYPZxwfbRY3MSJD5cH2VnhlhZ1wMCVo1HXd2rz34KaVcfb9a8XazZy2N1aWGmeHpmvIbeK6uZtMhae+vZ3tsozTT3DIdrFf3O5eGoA1/Bnm6p8d/iRrPlYg03T/DugRy/3pYI7vUpl/wCArfxfnXuteH/AJ5tX8H3/AI9uIfJfxtrN/r0IxtZ7GZxb6Y7DJ+Z7CC2Y/XtXuFAmf//U/bD4u+FtY8VeB7yDwu0MfiLTZINW0SSfPlLqVhILi3WQr8wjlZfJl28+W7DnOK+dfiNN4l+LWmeGfid4T8Pw+I/DmmaY2pPpq6ibaa7m3MmqaPewLE/n4EcaJbsfLNxG3ngGONX+1q+eg5+D3xIlWYbPBXj29DoyRgRaV4jnIDiRl4WDUzghjwLsEElrgYBo8u0zULLxX8Y/Bml3Ul34WudHshqllHo10tx4d1OO6imNhHbxXEOxJpLRdSD4ggn2RuVZlVGXovG+hn4cX+saW8sdn4E8cTySx3Lw+ZZ6B4iuzjzbyJXjElhfTMJHVzsFzkP8s+Uw/F3gPTfhL45vPGVvcw6F4b15sy6/cSySJ4Yc7jcRWVrKHtYPtxkk8u5ZVEUjujb1kjjPtHw0jh8UeG/EOj6vo9+nhxr06fp9l4gtz5tzpwsLZZHlScu8qTzmdy0xLtuO8A8AGeGW1sj6Rd+BPiRc3mnyeDGS80HxFZWaQS6FBZ2dsEuVnRZIdgSY+cjeaipvjmeVDmsGz1b4v/CvXtbsPGnibQ/COk6zqIv4ddl0GW+0O4ubiGKOaQ3aX9uNPeeWMzPBdJsEkjeXcTA/L3Pi74e+IvBGnS6M0Gp+K/ArW81pbmzlmn13QbeZBuiaDfjV7BWRMQOrzKvybLhDtXC8M6543tdDi13wPq2neM/CC3Fp/aFtYRvd3Bt0gSO+iS0fMlsIm3JHZ4eb5U3MDHIJwZt/Ev4FfFD45fD/AFHwJ4o+J+kXHh/XIUSc2HhlAzKkiyo8UzajIFYMoIYA03xN+xJ8G/EH7PNp+z3DafY7LS4zLp2rBFe9g1Ig779icb3lYnzUyFZTsG0Bdtrx18N/Bfg1P7b8LeEdZ0XVbq2W6mPhPVp9D06S7E0cYtp0tJo4nlkaZnDvasrKjl2B2hvPJvGkd+rWNreeNtQae8ubGGxttckgv1MAZlE6xwRywSTRI8kQaTJCOSy7c0CO80vwZ8QfgV8OdJ8P3PxZ8M6J4d8M6dbadbzah4cEX7m2jWJC7tqih5HwM4GWc8DJxXmB8NfGP4t+MdJ8W+LvFMtj4C0GC4jttQg0GfRdX1GbU9lu5022Nzc3EIaLMK3UkccoWZ/JT5lmX2SDwJ4Z8IeH7z4h+GvBN3e+IbW+Mcd7rTSeItaubJJRGLm0lubmWZRPHh0QzRlAd0keVKHhPEF5qFj4ngHxA1/UL3Uf7RV9D0SzeSfWb4QESlreysWgjijVS8f2iVIlBJeYlEhwAN8SX+j65Yy+FLeK08JfD/wfZzCV2IZLJLSVooZbuwkNtIFk8qWOARPKxmDJKoKSxN6f8N9KtNGt7n4x+M7WHwxZLZjTvD+l3KQ2sWi6K8qkPcLCoSG4vpBHNdY+WJVjjP8Aq2Jt+DvhbrniO+svFHxQhS0tLCf7fpHhWO4a7itLp3eU3uqXLE/bb3c5KjHkW5/1W9gJKwvjR4w+Ingy91TxFcx+V4X0/wCzC2drm3trGYSokYjupDumEs13KImZwlvDboZCXdthA8jk9X+K3xk0/wCJFtpt1p66fJqF08Gk6VLJHJp2oxfYhGn2e9SMtMTdubqQjy5YrOF2aJThJfZPjXqeoz+GtP8AhjpF6LbxH48m/seKe3DK8FoU36rfRgEsnk2ok8ti3EzRKWywNcDovgB7WLUPijLrU/gTQra2updJ02WO3kt9HspBvub9Uu1dLWa4Vd4jUBII8KUDNMrdv8JdK1XxNqt18Y/FEd1DPqlqun+H7K8CrNZaGjB1llQAbLm/cLcXC8FVEMRAMRoBnt2nafZ6Tp9rpWnxiG1s4Y7eCNeFSKJQiKPYKAKu0UUEn//V/fysPxL4b0PxhoF/4Y8SWkd9pmpQPb3NvJna8bjB5GCpHVWUhlIBBBANblFAHzho2s3Xg67T4N/GVl1fSdX32Oga9fRo8GrQurY0zUgRsW+SIbcsAl0o3r+83oPom2t4rS3itYBtihRY0BJbCqMAZOSeB1JzWV4j8N6F4v0S78OeJrGHUdMvozFcW06h0dTyOOxBwVYYKkAgggGvFIh8Svg662yxXvj7wUrBY2Q+d4i0iEL0cEj+04EwACMXYHUXLHIB7n0NXlvir4N+AfFerp4mnspdL1+PAXWdGuJtM1EqDkJLc2jRvNH/ANM5i6cn5eTXS+DvHnhDx/pY1jwhqkGpW4YxyCNsSwyL96KeFwJIZFPDRyKrKeoFZ/j3wRdeN4dEitfEeseHDo2tWeru2j3AgN8loWLWN3lW32s2797HxuwM8cEEfL118QtW8PXN3/wjPxZvtStbCYWs1vr3g651kxyvdy2UTfaNIjsH8uS4hkgiZwwkdGVWZgahT4yfFoTSLd+KtFjiiuUspGT4b+L/ADEuZdnlwkNeYEreYm1Dydy4HIruvG/wHvl8U+I/H/hjVrtZPEV/4VkudFs7axgt3XR9UW4nlnlMRllJSSSQncr5Ugs42quj4p8EeNZtVuPEenPeGy0vxjFrdzo1sLfdrNlFY2iJ5byjKyQTxeYih08zY0ZI3KwCtDhDrUt+0dt8SPiH46lXUJzbQ2ei+EdV8OW8jSKSsMcsdlLfbwFZgUvFbAJ6Cvp3wV8OPA/w8tJLXwdpFvpxuG33M6gyXV1Ieslzcylpp3Pd5XZvevEIfhlcSeNrTxNd6ZdXup23i7+14tYuXYt/ZV9bXBSAIz/uxaFxbeVsBCqj8liR7R4M8EXfhHVPE2pXXiTWNeXxFqj6lFbapOs0OmIyKn2SxUKvlwLjITJ9fvbmYEzvq4/x9omjeIfB2q6Vr4sBZSW7O76pCJ7OJov3kc00Rki3LE6h8eYh+XIZTyMPxn8WfCHgu9h0KaWbVfEN4rNZ6FpUf2vUrjaOohUgRR9jNO0cS/xOK4m2+H/i34n3UGtfGcQ2ujxNHPZ+DLSTzrVZEO9JNYuAAL2VTg+Qq/ZkYZxMyrIADkvBmi6r8YtN0CLWrq6vfh54ehtPs01+hS68YXloiGPUbuKQFlsA6+ZEjMTcviRv3Kr531eBjgUiqqKEQBVUYAHAAHaloEFFFFAH/9b9/KKKKACmSSJDG0srBUQFmYnAAAySTT68J+Ms9z4qm0n4L6X5gfxeZX1qeJ9htPD1qV/tBtw+YPcl47OPGCDM0g/1ZoA858HfCvwx8ZdY1T4863FqOl3+uyRQ+G7zTbyfTbuDQ7Iutpcb7V4y/wBuaSS5YS71aKSJGX5Oew1TTPjJ8NbC/wBfi8d6Vr/h3TbaW7nTxZYi1uYIIIi7s2qab5cYUYLMz2LkD1r6FtbW3sbaGys41hggRYoo0AVURBtVVA4AAAAFeD/Ecj4jeONJ+Dlt5U2l2oh8QeLA43q1jFKf7P09h0zeXMZd1bIMFvKrDEi5B3Mvw58WfjZqGjaZrWrfCSdodStIbsDS9csZZYhMocJLDfixKsARkAtg8HBrpW+KfjsriL4S+KzJ6PdeHlT/AL6GqH+Ve3AY4FFAHy34o+MHxo0CwtdYv/h5p+g6XcalaadNeavrqSPZLeSeTHdXEFhBOgiErIjET/LvDNtQOy9Uvw1+KHih5W+InxBuIbOUbRpnhK1/sWLadwIkvpJLm+JII+aGaDBGQMHFew+ItA0nxVoOo+Gdet0u9O1W2ls7qBxlZIZkKOp+oJ57V5j8GvEGqtpuofDvxbdJdeJfBU6afdyjKveWTru03UCp5zcwAeYR8onSVV4WgDz/AEjwR4a/Z9+Jthd+FdPe08MePRFpOoNvacW2t24drG6mlmZpT9tQvbySM53TLAD8zkn6nrkPHvg3TPiB4Q1PwhqzSRwajDsWeFtk1vMhDwXELjlZYZVWSNuzKDXP/CTxfqni3wp5fiWJbfxJoVzJo+uwIflW/tAA8qDqIriNkuYc8+VKmaAPT6KKKBBRRRQB/9f9/KKKKAK93d21haTX15IsMFvG0ssjnCoiAszMT0AAyTXxp8Ifjl8FNRuNb+LPivxx4c03WvFsyJb2d5rFmk9holkXTTrV43lHlO4Z7qaMjcss7I33AB9pMqsCrAEEYIPIIqm2mac4w9rCw941P9KBni2sftOfs/aRpV3qZ+IXhq8NrBJMLaz1WzubqYopYRwQRStJJI+NqIilmJAAJNbnwe8L6zovh258ReL1X/hKfFl0dZ1kKBi3kmRVt7FD3Syt1jt1P8RRpPvO1dB4z1bwD4A8N3/jXxgLLTtK0iLz7i6lhU+WoIC7QqlixYgKqgsWIAGTXnFj+078IbrQ/EGvX9/faLH4Yitp9Tt9Y0y+0+8iivW22rpbXEKSyCdvlj8tW3EgdTQB9A0V5f8ADn4v+DPihNqll4ca/ttQ0VoRqGnarYXWmXtuLhS8Dvb3ccb7JFBKMAQRXM/8NJ/B9Na1vQ7rWZbWXQLbU7u6nubK7htJItGIXUTa3UkQiuDbFgJVhZyD2oFY92rwL4uB/AeuaT8cLRvLtNFQ6d4oVI9xl0G4cE3LbRnOnTYuc87YTcAcvVaP9qL4Qy6KdYju9TMg1CLSxpo0jUTqr3U9t9siVNO8j7Syvbgyq4j2lBnNdBdfHn4Rf8I/4Q1yfXIJtP8AiFe2+l6CBHI7X1xdkosfk7dyhTlZTIoEZ4cg8UD1AftGfs/EZHxL8Ike2uWB/lNXjt38YvhHo3xr0PxJ4L8X+HtWh8dNB4d1u00/U7aecXke46TfiKJ2LAEvaSnGSJYSTtir60TQ9FjGI7C2UeghQfyFWU0+wjx5dvEuORhFGP0oAt0UUUCCiiigD//Q/fyiot5o3mgCWiot5o3mgDxr9oT4b6z8V/hTqvg7w5c21rqzzWN9YtebvsrXOnXkV5FHPsDMIpGiCOQrEA5weleKeMPA37RHxi8LavJ4m0rw54XvdO1HQdW8OaULuS+8+90W8W8l/tG9jiVfs9wVCRosTMn3m9D9obzRvNA7nydd+FP2n/ifpOpS3/iHT/g9cPqFnLYLo0EGv3ptYLeWO5ivJ7gQwss0rxyRhE3II8EncQPLfGnwP/aC8d+N9X1QroWkzxeGNd8Orrb3D3sGtW9/Eq2CNpk8Ui2TK6iS8dMh2GAsiYA/QPeaN5oC5+ZOh/Bb9pzwJ8OvEWhfDfRtO0WXxPqunf6NJrQu9Q02ytrFbXULmDVJ4XZri7KKtuGDi2QZAyQou+IP2TPi1qr+BPEXhPUtN8LDwzNoNta+Gp4V1SPRbbTb0XNxcQagXiM8k7os84MStMwVGf5Qa/SneaN5oC49QwUBjk4GT0yadUW80bzQIloqLeaN5oAloqLeaN5oA//Z";
    const COMPANY_INFO = window.portalContext.companyInfo;
    const QUOTATION_PAYMENT_QR_V2 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAADwCAYAAAA+VemSAAAAAklEQVR4AewaftIAAArTSURBVO3BwYmkwY6F0a+CskA7eSD/rZEH2smFmoaBWQQxEMnfmV16757z9fMHIjLSQkTGWojIWAsRGWshImMtRGSshYiMtRCRsRYiMtZCRMZaiMhYCxEZayEiYy1EZKyFiIy1EJGxFiIy1jd/gXnwW3UlT5kHJ13Jzjy41ZU8ZR6cdCU78+BWV3JiHpx0JTvz4Kmu5Cnz4LfqSp5YiMhYCxEZayEiYy1EZKyFiIz1zRt1JZ9kHtwyD251JSfmwa2uZGcevIt5sOtKTsyDp8yDXVdyYh78a13JJ5kH77AQkbEWIjLWQkTGWojIWN98mHnwVFfyVFeyMw9e0ZXcMg9udSUn5sGuKzkxD54wD17RlezMg1tdySvMg11X8pR58FRX8ikLERlrISJjLURkrIWIjLUQkbG+kf/TlbzCPNh1JSddyc48ODEPnupKdubBra7kxDx4qivZmQev6EoEFiIy1kJExlqIyFgLERlrISJjffNfyjy41ZWcdCU78+CpruSWeXCrKzkxD251JSfmwTt0JfL/W4jIWAsRGWshImMtRGSsbz6sK/kNupKnzINdV3JiHrxDV3LLPDjpSnbmwUlXctKVfJJ5sOtKnupKJlmIyFgLERlrISJjLURkrIWIjPXNG5kHv5V5sOtKTsyDk65kZx6cdCU78+AV5sGuKzkxD3ZdyYl5sOtKTsyDk65kZx6cdCX/mnnwn2AhImMtRGSshYiMtRCRsb75C7qSabqSnXnwVFdyYh7supIT8+CpruRWV7IzD36zruRWV/KfaiEiYy1EZKyFiIy1EJGxFiIy1tfPHzxkHpx0JTvz4KQrOTEPdl3JiXmw60rexTx4oit5F/Ng15X8BubBO3QlT5kHu67kFebBrit5h4WIjLUQkbEWIjLWQkTG+uY/SFeyMw9OupKnupKdefCUeXDSlezMg3cwDz6pK3kX8+AdzINb5sFJV/LEQkTGWojIWAsRGWshImMtRGSsr58/eMg8eKorOTEPPqUr+STz4KQreco82HUlt8yDk67kKfPgVldyYh7supLfwDy41ZU8sRCRsRYiMtZCRMZaiMhYCxEZ65u/oCs5MQ92XcmJeXDSlezMg5OuZGcenHQlt8yDk67klnlwyzw46Up25sFJV/IO5sFJV7IzD251JSfmwSeZB7uu5Kmu5B0WIjLWQkTGWojIWAsRGevr5w8eMg9OupJPMg9+q65kZx6cdCUn5sGuK/kNzINbXcnOPDjpSk7Mg11XcmIe3OpKbpkHJ13Jzjw46UqeWIjIWAsRGWshImMtRGSshYiM9fXzB29iHtzqSk7Mg1tdyc48eKorOTEPdl3JiXmw60pOzIOTruQJ8+CpruTEPNh1Jb+BebDrSm6ZB091Je+wEJGxFiIy1kJExlqIyFjf/AXmwa2u5Kmu5MQ82HUlJ+bBrit5l67kHcyDk67kVleyMw9e0ZV8knmw60pumQfv0pXszIOTruSJhYiMtRCRsRYiMtZCRMZaiMhYXz9/8EHmwVNdyVPmwTt0JbfMg6e6kmnMg11XcmIenHQlO/PgpCvZmQcnXcnOPDjpSk7Mg11X8g4LERlrISJjLURkrIWIjLUQkbG++QvMg5OuZNeVvMI8uGUePNGVnJgHT5kHu67kxDy4ZR7c6kqeMg9OupJbXcnOPDjpSk7Mg11XcmIefFJXsjMPTrqSJxYiMtZCRMZaiMhYCxEZ65tfriu51ZXszIOTrmRnHryiK/nXupJb5sFJV7IzD066khPzYNeVnJgHu67kFV3Jzjw46Up25sGtruS3WojIWAsRGWshImMtRGSshYiM9c1f0JXcMg+e6kpOzINdV/JJ5sEt8+BdzIN/zTy4ZR78BubBris5MQ/+tYWIjLUQkbEWIjLWQkTG+uYvMA9OupJdV/IK8+BWV7IzD251JSfmwa2u5JZ5cNKVnJgHT3Ql/ym6klvmwa2u5Kmu5FMWIjLWQkTGWojIWAsRGWshImN9/fzBm5gHu67kKfPgqa5kZx6cdCUn5sETXcmJeXCrK3nKPNh1JSfmwUlXsjMPTrqSnXnwiq5kZx7c6kpumQfv0pU8sRCRsRYiMtZCRMZaiMhYXz9/8JB58C5dyRPmwa2u5BXmwTt0JbfMg5Ou5JZ58K91JSfmwUlXcss82HUlt8yDp7qSd1iIyFgLERlrISJjLURkrIWIjPXNh3UlJ+bBiXnwRFdyYh7szINXdCW3zIOnzINdV3LLPLjVlZyYByddyRPmwUlXcss8eMo82HUlrzAPPmUhImMtRGSshYiMtRCRsRYiMtbXzx88ZB6cdCW3zIOTruRTzIOTruTEPNh1JbfMg5Ou5JPMg11X8huYB091JTvz4KQr2ZkHJ13JiXlwqyt5YiEiYy1EZKyFiIy1EJGxvvkLupIT82DXlTxlHjzVlTzVldwyD3ZdyYl58A5difyvruRWV/KKruRTFiIy1kJExlqIyFgLERlrISJjffNGXckndSU78+DEPNh1JSfmwa2u5KQr2ZkHr+hKnjAPTrqSnXnwiq7klnmw60pOupJb5sEt8+BdupKdeXDSlTyxEJGxFiIy1kJExlqIyFjf/AXmwUlX8knmwa2u5LfqSk7Mgye6khPz4FZXcmIe7LqSk67kKfNg15WcmAe7ruTEPNh1Ja8wDz5lISJjLURkrIWIjLUQkbEWIjLW188fvIl5sOtKfivz4Kmu5JZ58IquZGcenHQl/5p5cKsreco8OOlKdubBSVdyyzw46Uo+ZSEiYy1EZKyFiIy1EJGxFiIy1jd/gXlw0pXszIPfoCv5JPNg15U81ZWcmAf/WlfylHnwlHlwyzzYdSWvMA92Xck7LERkrIWIjLUQkbEWIjLW188f/BcyD251JSfmwa2u5B3Mg6e6kp158C5dyVPmwa4reco82HUlJ+bBSVeyMw9OupInFiIy1kJExlqIyFgLERlrISJjffMXmAe/VVdy0pXszIMT8+CkK7llHuy6knfpSp7oSk7Mg5OuZGcePGUePGUe7LqSW+bBSVdyYh58ykJExlqIyFgLERlrISJjffNGXcknmQdPdCUn5sEt8+CWefCKruSWebDrSk7Mg11X8lRX8ht0Jf9aV/IOCxEZayEiYy1EZKyFiIy1EJGxvvkw8+CpruQp82DXlZx0JSfmwRNdyYl5cGIevENXcqsruWUenHQlt7qSE/NgZx68Q1fylHlw0pU8sRCRsRYiMtZCRMZaiMhY3/yX6kp25sFJV3LSlezMg1vmwSu6kp15cNKV7MyDk65kZx68oivZdSUn5sGtruSkK3kH8+AdupJ3WIjIWAsRGWshImMtRGSshYiM9c1/KfPglnlw0pXc6kr+ta7kxDx4yjzYdSUnXcnOPHiFebDrSm6ZB+/SlezMg5Ou5ImFiIy1EJGxFiIy1kJExlqIyFjffFhX8ht0JTvz4KQrudWV3DIPXtGV7LqSW+bBU13JiXnwRFdyYh6cdCU78+CkK9l1JSfmwS3z4FZX8g4LERlrISJjLURkrIWIjPX18wcPmQe/VVdyYh7supKnzIOTruSWefAOXcmJeXCrK7llHpx0Je9gHjzVlezMg3fpSp5YiMhYCxEZayEiYy1EZKyFiIz19fMHIjLSQkTGWojIWAsRGWshImMtRGSshYiMtRCRsRYiMtZCRMZaiMhYCxEZayEiYy1EZKyFiIy1EJGx/gdvfQ46ZzBmzAAAAABJRU5ErkJggg==";
    const PAGE_SIZE = 10;
    const content = document.getElementById("content");

    let srfRecords = [];
    let srfFilter = {
      search: "",
      type: "",
      status: "",
      page: 1
    };
    let quotationRecords = [];
    let quotationFilter = {
      customer: "", item: "",
      type: "",
      status: "",
      page: 1
    };
    let employeeColumns = [];
    let employeeRecords = [];
    let employeeFilter = {
      search: "",
      role: "",
      designation: "",
      status: "",
      page: 1
    };
    let currentEmployeeEditOriginalEmail = "";
    let salaryRecords = [];
    let salaryHistoryRecords = [];
    let salaryMonth = "";
    let currentSalarySlipPayload = null;
    let letterheadHistoryRecords = [];
    let activeLetterheadType = "";
    let pendingLetterheadPdf = null;
    let customers = [];
    let customerFilter = { search: "", page: 1 };
    let customerOnboardingReturn = "list";
    let customerOnboardingDraft = {};
    let editingCustomerRecordId = "";
    let activeSrfType = "";
    let selectedCustomer = null;
    let selectedQuotationCustomer = null;
    let currentSrfDraft = null;
    let savedSrfPreviewRecords = [];
    let currentQuotationDraft = null;
    let srfDevices = [];
    let quotationItems = [];
    let quotationInstrumentCatalog = [];
    let currentPdfRecord = null;
    let pdfBackMode = "list";
    let quotationPdfBackMode = "list";
    let quotationEmailConfiguration = null;
    let activeQuotationCategory = "";
    let isEditingQuotation = false;
    let dashboardMetricsData = null;

    if (SESSION_TOKEN) {
      sessionStorage.setItem("calibUser", CURRENT_USER);
      sessionStorage.setItem("calibRole", CURRENT_ROLE);
      sessionStorage.setItem("calibDesignation", CURRENT_DESIGNATION);
      sessionStorage.setItem("calibSessionToken", SESSION_TOKEN);
    }

    const SESSION_INACTIVITY_MS = 30 * 60 * 1000;
    let sessionExpiresAt = Date.now() + SESSION_INACTIVITY_MS;
    let lastSessionTouchAt = 0;
    let sessionLogoutStarted = false;

    function refreshSessionActivity() {
      if (sessionLogoutStarted || !getSessionToken()) return;
      sessionExpiresAt = Date.now() + SESSION_INACTIVITY_MS;
      updateSessionCountdown();
      if (Date.now() - lastSessionTouchAt < 60000) return;
      lastSessionTouchAt = Date.now();
      portalRpc.withSuccessHandler(function(response) {
        if (!response || !response.success) expireSession();
      }).touchSession(getSessionToken());
    }

    function updateSessionCountdown() {
      const remaining = Math.max(0, sessionExpiresAt - Date.now());
      const display = document.getElementById("sessionTimeRemaining");
      if (display) {
        const seconds = Math.ceil(remaining / 1000);
        display.textContent = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
      }
      if (!remaining) expireSession();
    }

    function expireSession() {
      if (sessionLogoutStarted) return;
      sessionLogoutStarted = true;
      logout();
    }

    ["pointerdown", "keydown", "input", "change"].forEach(function(eventName) {
      document.addEventListener(eventName, refreshSessionActivity, { passive: true });
    });
    setInterval(updateSessionCountdown, 1000);

    function replaceDocument(html) {
      document.open();
      document.write(html);
      document.close();
    }

    function escapeHtml(value) {
      return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function setContent(html) {
      content.innerHTML = html;
    }

    function setSidebarCollapsed(collapsed, persistPreference) {
      const workspace = document.getElementById("workspace");
      const toggle = document.getElementById("railToggle");
      if (!workspace) return;
      workspace.classList.toggle("sidebarCollapsed", Boolean(collapsed));
      if (toggle) toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
      if (persistPreference !== false) {
        localStorage.setItem("calibSidebarCollapsedV2", collapsed ? "1" : "0");
      }
    }

    function toggleSidebar() {
      const workspace = document.getElementById("workspace");
      setSidebarCollapsed(!workspace.classList.contains("sidebarCollapsed"));
    }

    function openFromSidebar(action) {
      if (window.matchMedia("(max-width: 900px)").matches) setSidebarCollapsed(true, false);
      if (typeof action === "function") action();
    }

    function updateRailClock() {
      const timeElement = document.getElementById("railClockTime");
      const dateElement = document.getElementById("railClockDate");
      const now = new Date();

      if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        });
      }

      if (dateElement) {
        dateElement.textContent = now.toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric"
        });
      }
    }

    function initializeDashboardChrome() {
      const storedPreference = localStorage.getItem("calibSidebarCollapsedV2");
      const shouldCollapse = window.matchMedia("(max-width: 900px)").matches || storedPreference === "1";
      setSidebarCollapsed(shouldCollapse, false);
      updateRailClock();
      window.setInterval(updateRailClock, 1000);

      const rail = document.getElementById("moduleRail");
      if (rail) {
        rail.addEventListener("click", function(event) {
          const selectedTile = event.target.closest(".moduleTile");
          if (!selectedTile) return;
          rail.querySelectorAll(".moduleTile").forEach(function(tile) {
            tile.classList.toggle("isActive", tile === selectedTile);
          });
        });
      }
    }

    function dashboardModules() {
      const modules = [
        { code: "QT", name: "Quotation", description: "Create commercial quotations and generate SRFs.", action: "loadQuotations()", admin: true },
        { code: "SRF", name: "Service Request Form", description: "Capture NABL and Non-NABL service requests.", action: "loadSRF()" },
        { code: "RP", name: "Reports", description: "Review calibration and operational outputs.", action: "openModule('Reports', 'RP')" },
        { code: "LH", name: "Letter Head", description: "Generate NABL, Non-NABL, and plain report PDFs.", action: "loadLetterheadSection()" },
        { code: "CU", name: "Customers", description: "Onboard and search customer records.", action: "loadCustomersModule()", admin: true },
        { code: "EM", name: "Employees", description: "Maintain employee records and application access.", action: "loadEmployees()", admin: true },
        { code: "PAY", name: "Salary Slips", description: "Prepare confidential monthly salary slips.", action: "loadSalarySection()", admin: true },
        { code: "IN", name: "Invoices", description: "Access and track billing documents.", action: "openModule('Invoices', 'IN')", admin: true },
        { code: "RD", name: "Reference data", description: "Manage instruments and state codes.", action: "loadReferenceData()", onlyAdmin: true }
      ];
      return modules.filter(function(module) { return module.code === 'PAY' ? CURRENT_HAS_SALARY_ACCESS : module.onlyAdmin ? CURRENT_IS_ADMIN : !module.admin || CURRENT_HAS_FULL_ACCESS; });
    }

    function showDashboard() {
      if (window.matchMedia("(max-width: 900px)").matches) setSidebarCollapsed(true, false);
      document.querySelectorAll(".moduleTile.isActive").forEach(function(tile) { tile.classList.remove("isActive"); });
      setContent(`
        <section class="dashboardHero">
          <h2>Welcome to ${escapeHtml(APP_NAME)}</h2>
          <p>Select a workspace below. The navigation rail stays compact so the active canvas can use the full browser width.</p>
        </section>
        <section class="dashboardModuleGrid" aria-label="Application modules">
          ${dashboardModules().map(function(module) {
            return `<button class="dashboardModuleTile" type="button" onclick="${module.action}"><span class="moduleCode">${escapeHtml(module.code)}</span><strong>${escapeHtml(module.name)}</strong><p>${escapeHtml(module.description)}</p></button>`;
          }).join("")}
        </section>
      `);
    }

    function compactRupees(value) {
      const amount = Number(value) || 0;
      if (Math.abs(amount) >= 10000000) return "Rs " + (amount / 10000000).toFixed(1).replace(/\.0$/, "") + "Cr";
      if (Math.abs(amount) >= 100000) return "Rs " + (amount / 100000).toFixed(1).replace(/\.0$/, "") + "L";
      if (Math.abs(amount) >= 1000) return "Rs " + (amount / 1000).toFixed(1).replace(/\.0$/, "") + "K";
      return "Rs " + Math.round(amount);
    }

    function renderQuotationTrend(trend) {
      const chart = document.getElementById("quotationTrendChart");
      const insights = document.getElementById("quotationTrendInsights");
      if (!chart || !insights) return;

      const quarters = trend && Array.isArray(trend.quarters) ? trend.quarters.map(function(item) {
        return {
          label: String(item && item.label || ""),
          value: Math.max(0, Number(item && item.value) || 0),
          count: Math.max(0, Number(item && item.count) || 0)
        };
      }) : [];

      if (!quarters.length) {
        chart.innerHTML = `<div class="trendEmpty">Quotation history is not available yet.</div>`;
        insights.innerHTML = "";
        return;
      }

      const svgWidth = 920;
      const svgHeight = 300;
      const left = 72;
      const right = 70;
      const top = 22;
      const bottom = 58;
      const plotWidth = svgWidth - left - right;
      const plotHeight = svgHeight - top - bottom;
      const maxValue = Math.max.apply(null, quarters.map(function(item) { return item.value; }).concat([1]));
      const maxCount = Math.max.apply(null, quarters.map(function(item) { return item.count; }).concat([1]));
      const stepX = quarters.length > 1 ? plotWidth / (quarters.length - 1) : 0;
      const valuePoints = quarters.map(function(item, index) {
        return { x: left + (index * stepX), y: top + plotHeight - (item.value / maxValue * plotHeight), item: item };
      });
      const countPoints = quarters.map(function(item, index) {
        return { x: left + (index * stepX), y: top + plotHeight - (item.count / maxCount * plotHeight), item: item };
      });
      const pathFor = function(points) {
        return points.map(function(point, index) { return (index ? "L" : "M") + point.x.toFixed(1) + " " + point.y.toFixed(1); }).join(" ");
      };
      const grid = [];

      for (let index = 0; index <= 4; index++) {
        const ratio = index / 4;
        const y = top + (plotHeight * ratio);
        grid.push(`<line class="trendGridLine" x1="${left}" y1="${y}" x2="${svgWidth - right}" y2="${y}"></line>`);
        grid.push(`<text class="trendAxisText" x="${left - 10}" y="${y + 3}" text-anchor="end">${escapeHtml(compactRupees(maxValue * (1 - ratio)))}</text>`);
        grid.push(`<text class="trendAxisText" x="${svgWidth - right + 10}" y="${y + 3}" text-anchor="start">${Math.round(maxCount * (1 - ratio))}</text>`);
      }

      const valuePath = pathFor(valuePoints);
      const countPath = pathFor(countPoints);
      const valueAreaPath = valuePath + ` L ${valuePoints[valuePoints.length - 1].x.toFixed(1)} ${(top + plotHeight).toFixed(1)} L ${valuePoints[0].x.toFixed(1)} ${(top + plotHeight).toFixed(1)} Z`;
      const labels = quarters.map(function(item, index) {
        return `<text class="trendQuarterText" x="${valuePoints[index].x}" y="${svgHeight - 22}" text-anchor="middle">${escapeHtml(item.label)}</text>`;
      }).join("");
      const valueDots = valuePoints.map(function(point) {
        return `<circle class="trendValuePoint" cx="${point.x}" cy="${point.y}" r="4"><title>${escapeHtml(point.item.label)}: ${escapeHtml(compactRupees(point.item.value))}</title></circle>`;
      }).join("");
      const countDots = countPoints.map(function(point) {
        return `<circle class="trendCountPoint" cx="${point.x}" cy="${point.y}" r="4"><title>${escapeHtml(point.item.label)}: ${point.item.count} quotations</title></circle>`;
      }).join("");
      const accessibleRows = quarters.map(function(item) {
        return `<tr><th>${escapeHtml(item.label)}</th><td>${item.count}</td><td>Rs ${escapeHtml(formatCurrency(item.value))}</td></tr>`;
      }).join("");

      chart.innerHTML = `
        <svg viewBox="0 0 ${svgWidth} ${svgHeight}" role="img" aria-labelledby="quotationTrendSvgTitle quotationTrendSvgDescription">
          <title id="quotationTrendSvgTitle">Quarterly quotation count and value</title>
          <desc id="quotationTrendSvgDescription">Quotation value uses the left axis and quotation count uses the right axis.</desc>
          <defs><linearGradient id="quotationValueGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e91e8f" stop-opacity="0.18"></stop><stop offset="100%" stop-color="#e91e8f" stop-opacity="0.01"></stop></linearGradient></defs>
          ${grid.join("")}
          <text class="trendAxisText" x="${left}" y="12">Value</text>
          <text class="trendAxisText" x="${svgWidth - right}" y="12" text-anchor="end">Count</text>
          <path class="trendValueArea" d="${valueAreaPath}"></path>
          <path class="trendValuePath" d="${valuePath}"></path>
          <path class="trendCountPath" d="${countPath}"></path>
          ${valueDots}${countDots}${labels}
        </svg>
        <table class="srOnly"><caption>Quarterly quotation trend data</caption><thead><tr><th>Quarter</th><th>Count</th><th>Value</th></tr></thead><tbody>${accessibleRows}</tbody></table>
      `;

      const highestValue = trend && trend.highestValueMonth;
      const highestCount = trend && trend.highestCountMonth;
      const insightMarkup = function(label, item) {
        if (!item) return `<div class="trendInsight"><span>${escapeHtml(label)}</span><strong>No quotation data</strong><small>Latest 12 months</small></div>`;
        return `<div class="trendInsight"><span>${escapeHtml(label)}</span><strong>${escapeHtml(item.label || "-")}</strong><small>Rs ${escapeHtml(formatCurrency(item.value))} · ${Number(item.count) || 0} quotations</small></div>`;
      };
      insights.innerHTML = insightMarkup("Highest quotation value month", highestValue) + insightMarkup("Highest quotation count month", highestCount);
    }

    function moduleMetricsMarkup(module) {
      if (module === "srf") {
        const now = new Date();
        const current = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Kolkata", year:"numeric", month:"2-digit"}).formatToParts(now);
        const currentYear = Number(current.find(function(part) { return part.type === "year"; }).value);
        const currentQuarter = Math.floor((Number(current.find(function(part) { return part.type === "month"; }).value) - 1) / 3);
        const records = srfRecords.filter(function(record) {
          const date = new Date(record.createdAt);
          if (isNaN(date.getTime())) return false;
          const parts = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Kolkata", year:"numeric", month:"2-digit"}).formatToParts(date);
          return Number(parts.find(function(part) { return part.type === "year"; }).value) === currentYear && Math.floor((Number(parts.find(function(part) { return part.type === "month"; }).value) - 1) / 3) === currentQuarter;
        });
        const detail = "Q" + (currentQuarter + 1) + " " + currentYear;
        const count = function(scope) { return records.filter(function(record) { return srfRecordScope(record) === scope; }).length; };
        return `<section class="overview moduleOverview" aria-label="Quarterly SRF metrics"><div class="metric"><span>Quarterly SRFs</span><strong>${records.length}</strong><small>${detail}</small></div><div class="metric"><span>NABL SRFs</span><strong>${count("NABL")}</strong><small>${detail}</small></div><div class="metric"><span>Non-NABL SRFs</span><strong>${count("Non-NABL")}</strong><small>${detail}</small></div></section>`;
      }
      const data = dashboardMetricsData && dashboardMetricsData[module === "quotation" ? "quotations" : "invoices"];
      const detail = dashboardMetricsData ? (data && data.available === false ? "Invoice sheet not found" : dashboardMetricsData.quarterLabel || "Current quarter") : "Current quarter";
      const prefix = module === "quotation" ? "quotation" : "invoice";
      const title = module === "quotation" ? "quotation" : "invoice";
      return `<section class="overview moduleOverview" aria-label="Quarterly ${title} metrics"><div id="${prefix}ValueMetric" class="metric ${data ? "" : "isLoading"}"><span>Quarterly ${title} value</span><strong>${data ? "Rs " + escapeHtml(formatCurrency(data.value)) : "Loading..."}</strong><small>${escapeHtml(detail)}</small></div><div id="${prefix}CountMetric" class="metric ${data ? "" : "isLoading"}"><span>Quarterly ${title}s</span><strong>${data ? Number(data.count || 0) : "Loading..."}</strong><small>${escapeHtml(detail)}</small></div></section>`;
    }

    function setDashboardMetric(id, value, detail) {
      const metric = document.getElementById(id);

      if (!metric) return;
      metric.classList.remove("isLoading");
      const strong = metric.querySelector("strong");
      const small = metric.querySelector("small");
      if (strong) strong.textContent = value;
      if (small) small.textContent = detail;
    }

    function loadDashboardMetrics() {
      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            ["quotationValueMetric", "quotationCountMetric", "invoiceValueMetric", "invoiceCountMetric"].forEach(function(id) {
              setDashboardMetric(id, "-", "Metrics unavailable");
            });
            dashboardMetricsData = { quotationTrend: null };
            renderQuotationTrend(null);
            return;
          }

          const quarter = response.quarterLabel || "Current quarter";
          const quotations = response.quotations || { count: 0, value: 0 };
          const invoices = response.invoices || { count: 0, value: 0, available: false };
          const invoiceDetail = invoices.available === false ? "Invoice sheet not found" : quarter;

          setDashboardMetric("quotationValueMetric", "Rs " + formatCurrency(quotations.value), quarter);
          setDashboardMetric("quotationCountMetric", String(quotations.count || 0), quarter);
          setDashboardMetric("invoiceValueMetric", "Rs " + formatCurrency(invoices.value), invoiceDetail);
          setDashboardMetric("invoiceCountMetric", String(invoices.count || 0), invoiceDetail);
          dashboardMetricsData = response;
          renderQuotationTrend(response.quotationTrend);
        })
        .withFailureHandler(function() {
          ["quotationValueMetric", "quotationCountMetric", "invoiceValueMetric", "invoiceCountMetric"].forEach(function(id) {
            setDashboardMetric(id, "-", "Metrics unavailable");
          });
          dashboardMetricsData = { quotationTrend: null };
          renderQuotationTrend(null);
        })
        .getDashboardMetrics(getSessionToken());
    }

    function getSessionToken() {
      return sessionStorage.getItem("calibSessionToken") || SESSION_TOKEN;
    }

    function displayValue(value) {
      const text = String(value || "").trim();
      return text || "-";
    }

    function documentNumberCompareDesc(first, second, key) {
      const a = String(key ? first[key] : first || "").match(/\d+|\D+/g) || [];
      const b = String(key ? second[key] : second || "").match(/\d+|\D+/g) || [];
      const length = Math.max(a.length, b.length);
      for (let index = 0; index < length; index += 1) {
        if (a[index] == null) return 1;
        if (b[index] == null) return -1;
        const aNumber = /^\d+$/.test(a[index]);
        const bNumber = /^\d+$/.test(b[index]);
        const comparison = aNumber && bNumber
          ? Number(b[index]) - Number(a[index])
          : b[index].localeCompare(a[index], undefined, { sensitivity: "base" });
        if (comparison) return comparison;
      }
      return 0;
    }

    function clampNumber(value, min, max) {
      return Math.min(Math.max(value, min), max);
    }

    function setPdfPrintScale() {
      const sheet = document.querySelector(".pdfSheet");

      if (!sheet) {
        document.documentElement.style.setProperty("--pdf-print-scale", "0.9");
        return;
      }

      const measure = document.createElement("div");
      measure.style.position = "absolute";
      measure.style.left = "-9999px";
      measure.style.top = "0";
      measure.style.width = "1mm";
      measure.style.height = "289mm";
      document.body.appendChild(measure);

      const printableHeight = measure.getBoundingClientRect().height || 1092;
      document.body.removeChild(measure);

      const sheetHeight = sheet.getBoundingClientRect().height || printableHeight;
      const scale = clampNumber((printableHeight / sheetHeight) * 1.35, 0.55, 0.95);

      document.documentElement.style.setProperty("--pdf-print-scale", String(scale.toFixed(2)));
    }

    function printCurrentPdf() {
      setPdfPrintScale();
      window.print();
    }

    window.addEventListener("beforeprint", setPdfPrintScale);

    function normalizeText(value) {
      return String(value || "")
        .trim()
        .toLowerCase();
    }

    function normalizeKey(value) {
      return normalizeText(value)
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "");
    }

    function uniqueValues(records, getter) {
      const seen = {};

      return records
        .map(getter)
        .map(function(value) {
          return String(value || "").trim();
        })
        .filter(function(value) {
          if (!value || seen[value]) {
            return false;
          }

          seen[value] = true;
          return true;
        })
        .sort(function(a, b) {
          return a.localeCompare(b);
        });
    }

    function renderSelectOptions(values, selectedValue, allLabel) {
      return `
        <option value="">${escapeHtml(allLabel || "All")}</option>
        ${values.map(function(value) {
          return `<option value="${escapeHtml(value)}" ${selectedAttr(selectedValue, value)}>${escapeHtml(value)}</option>`;
        }).join("")}
      `;
    }

    function clampPage(page, totalPages) {
      const current = Number(page) || 1;

      return Math.min(Math.max(current, 1), totalPages);
    }

    function getPageSlice(records, page) {
      const start = (page - 1) * PAGE_SIZE;

      return {
        start: start,
        end: start + PAGE_SIZE,
        rows: records.slice(start, start + PAGE_SIZE)
      };
    }

    function renderPagination(totalRecords, page, onPageFunction) {
      const totalPages = Math.max(Math.ceil(totalRecords / PAGE_SIZE), 1);
      const currentPage = clampPage(page, totalPages);
      const start = totalRecords ? ((currentPage - 1) * PAGE_SIZE) + 1 : 0;
      const end = Math.min(currentPage * PAGE_SIZE, totalRecords);

      return `
        <div class="paginationBar">
          <span>Showing ${start}-${end} of ${totalRecords}</span>
          <div class="pageControls">
            <button class="secondaryButton compactButton" type="button" onclick="${onPageFunction}(${currentPage - 1})" ${currentPage <= 1 ? "disabled" : ""}>
              Previous
            </button>
            <span class="pageIndicator">Page ${currentPage} of ${totalPages}</span>
            <button class="secondaryButton compactButton" type="button" onclick="${onPageFunction}(${currentPage + 1})" ${currentPage >= totalPages ? "disabled" : ""}>
              Next
            </button>
          </div>
        </div>
      `;
    }

    function formatDate(value) {
      if (!value) {
        return "-";
      }

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return String(value);
      }

      return String(date.getDate()).padStart(2, "0") + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        date.getFullYear();
    }

    function formatDateOnly(value) {
      if (!value) {
        return "-";
      }

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return String(value);
      }

      return String(date.getDate()).padStart(2, "0") + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        date.getFullYear();
    }

    function formatCurrency(value) {
      return Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }

    function renderField(label, value, extraClass) {
      return `
        <div class="reviewItem ${extraClass || ""}">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(displayValue(value))}</strong>
        </div>
      `;
    }

    function renderWorkflowBanner(kind, title, message) {
      const code = kind === "quotation" ? "QT" : "SRF";

      return `
        <div class="workflowBanner ${escapeHtml(kind)}">
          <span class="workflowBannerIcon">${escapeHtml(code)}</span>
          <span>
            <strong>${escapeHtml(title)}</strong>
            <span>${escapeHtml(message)}</span>
          </span>
        </div>
      `;
    }

    function renderPdfField(label, value, extraClass) {
      return `
        <div class="pdfDataItem ${extraClass || ""}">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(displayValue(value))}</strong>
        </div>
      `;
    }

    function emptyDevice() {
      return {
        nomenclature: "",
        make: "",
        model: "",
        serialNo: "",
        idNo: "",
        range: "",
        scope: ["NABL", "Non-NABL"].includes(activeSrfType) ? activeSrfType : "",
        serviceAt: "",
        quantity: 1,
        remarks: "",
        accessories: ""
      };
    }

    function emptyQuotationItem() {
      return {
        quotationType: activeQuotationCategory === "sales" ? "Sales" : "Calibration",
        description: "",
        scope: "NABL",
        rangeModel: "",
        quantity: 1,
        unitType: "Nos",
        unitPrice: "",
        discountPercent: 0,
        remarks: ""
      };
    }

    function quotationItemGrossTotal(item) {
      return Math.round((Number(item.quantity || 0) * Number(item.unitPrice || 0)) * 100) / 100;
    }

    function quotationItemDiscountAmount(item) {
      return item.discountType === 'amount' ? Math.round(Number(item.discountValue || 0)*100)/100 : Math.round((quotationItemGrossTotal(item) * normalizeDiscountPercent(item.discountPercent) / 100) * 100) / 100;
    }

    function quotationItemTotal(item) {
      return Math.round((quotationItemGrossTotal(item) - quotationItemDiscountAmount(item)) * 100) / 100;
    }

    function normalizeDiscountPercent(value) {
      const percent = Number(value || 0);

      if (!Number.isFinite(percent) || percent < 0) {
        return 0;
      }

      return Math.min(Math.round(percent * 100) / 100, 100);
    }

    function normalizeQuotationItems(record) {
      const items = record && Array.isArray(record.items) ? record.items : [];
      const fallbackType = String(record && record.type || "").split(",")[0].trim() ||
        (activeQuotationCategory === "sales" ? "Sales" : "Calibration");

      return items.map(function(item) {
        const storedScope = item.scope || "NABL";
        return {
          displayIndex: item.displayIndex,
          quotationType: item.quotationType || item.type || fallbackType,
          description: item.description || "",
          instrumentRemarks: item.instrumentRemarks || "",
          scope: storedScope === "NABL" ? "NABL" : "Non-NABL/ISO",
          serviceAt: item.serviceAt || "",
          rangeModel: item.rangeModel || "",
          quantity: Number(item.quantity || 0),
          unitType: QUOTATION_UNIT_TYPE_OPTIONS.indexOf(item.unitType || item.unit) !== -1 ? (item.unitType || item.unit) : "Nos",
          unitPrice: Number(item.unitPrice || 0),
          discountType: item.discountType || 'percent', discountValue: Number(item.discountValue || 0),
          discountPercent: item.discountPercent == null ? 0 : normalizeDiscountPercent(item.discountPercent),
          grossTotal: Number(item.grossTotal == null ? quotationItemGrossTotal(item) : item.grossTotal),
          discountAmount: Number(item.discountAmount == null ? quotationItemDiscountAmount(item) : item.discountAmount),
          total: Number(item.total == null ? quotationItemTotal(item) : item.total),
          remarks: item.remarks || ""
        };
      });
    }

    const CALIBRATION_QUOTATION_TYPE_OPTIONS = ["Calibration", "Mapping", "Service", "Service & Calibration"];
    const SALES_QUOTATION_TYPE_OPTIONS = ["Sales", "Sales & Calibration"];
    const QUOTATION_TYPE_OPTIONS = CALIBRATION_QUOTATION_TYPE_OPTIONS.concat(SALES_QUOTATION_TYPE_OPTIONS);
    const QUOTATION_VALIDITY_OPTIONS = ["7 Days", "15 Days", "30 Days"];
    const QUOTATION_PAYMENT_TERM_OPTIONS = ["15 days from invoice date", "30 days from invoice date", "100% advance payment", "Payment against performa invoice"];
    const QUOTATION_UNIT_TYPE_OPTIONS = ["Nos", "Pcs", "Set"];
    const QUOTATION_CHARGE_OPTIONS = ["Onsite Transportation Charges/Visit", "Courier Charges", "Pickup & Delivery Charges"];

    function quotationTypeOptionsForCategory() {
      return activeQuotationCategory === "sales"
        ? SALES_QUOTATION_TYPE_OPTIONS
        : CALIBRATION_QUOTATION_TYPE_OPTIONS;
    }

    function normalizeQuotationCharges(charges) {
      return (Array.isArray(charges) ? charges : []).map(function(charge) {
        const type = String(charge.type || "") === "Onsite Transportation Charges"
          ? "Onsite Transportation Charges/Visit"
          : String(charge.type || "");
        const quantity = charge.quantity == null ? 1 : Number(charge.quantity);
        const unitPrice = Math.round(Number(charge.unitPrice == null ? charge.amount || 0 : charge.unitPrice) * 100) / 100;
        return { type: type, quantity: quantity, unitPrice: unitPrice, amount: Math.round(quantity * unitPrice * 100) / 100 };
      }).filter(function(charge) {
        return QUOTATION_CHARGE_OPTIONS.indexOf(charge.type) !== -1 && Number.isInteger(charge.quantity) && charge.quantity > 0 && Number.isFinite(charge.amount) && charge.amount > 0;
      });
    }

    function quotationTotals(items, discountPercent, charges, roundOffEnabled) {
      const normalizedItems = normalizeQuotationItems({ items: items, discountPercent: discountPercent });
      const subTotal = normalizedItems.reduce(function(sum, item) { return sum + quotationItemGrossTotal(item); }, 0);
      const hasIndividualDiscounts = normalizedItems.some(function(item) { return quotationItemDiscountAmount(item) > 0; });
      const normalizedOverallDiscount = normalizeDiscountPercent(discountPercent);
      const discountAmount = hasIndividualDiscounts
        ? Math.round(normalizedItems.reduce(function(sum, item) { return sum + quotationItemDiscountAmount(item); }, 0) * 100) / 100
        : Math.round(subTotal * normalizedOverallDiscount) / 100;
      const normalizedDiscountPercent = hasIndividualDiscounts && subTotal ? Math.round((discountAmount * 100 / subTotal) * 100) / 100 : normalizedOverallDiscount;
      const standardCharges = normalizeQuotationCharges(charges);
      const standardChargesTotal = Math.round(standardCharges.reduce(function(sum, charge) { return sum + charge.amount; }, 0) * 100) / 100;
      const itemsAfterDiscount = Math.round(Math.max(subTotal - discountAmount, 0) * 100) / 100;
      const taxableTotal = Math.round((itemsAfterDiscount + standardChargesTotal) * 100) / 100;
      const gstAmount = Math.round(taxableTotal * 18) / 100;

      return {
        subTotal: Math.round(subTotal * 100) / 100,
        discountPercent: normalizedDiscountPercent,
        discountAmount: discountAmount,
        itemsAfterDiscount: itemsAfterDiscount,
        standardCharges: standardCharges,
        standardChargesTotal: standardChargesTotal,
        taxableTotal: taxableTotal,
        gstPercent: 18,
        gstAmount: Math.round(gstAmount * 100) / 100,
        roundOffEnabled: !!roundOffEnabled,
        roundOff: roundOffEnabled ? Math.round((Math.round(taxableTotal+gstAmount)-(taxableTotal+gstAmount))*100)/100 : 0,
        grandTotal: roundOffEnabled ? Math.round(taxableTotal + gstAmount) : Math.round((taxableTotal + gstAmount) * 100) / 100
      };
    }

    function normalizeDevices(record) {
      const devices = record && Array.isArray(record.devices) ? record.devices : [];

      if (devices.length) {
        return devices.map(function(device) {
          return Object.assign({}, device, {
            scope: srfScope(device.scope) || srfScope(record.type),
            serviceAt: device.serviceAt || (record.type === "SRF OnSite" ? "Onsite" : record.type === "SRF Lab" ? "Lab" : ""),
            quantity: Math.max(1, Math.round(Number(device.quantity || 1)) || 1),
            remarks: device.remarks || "",
            accessories: device.accessories || ""
          });
        });
      }

      if (
        record &&
        (record.nomenclature || record.make || record.model || record.serialNo || record.idNo || record.range)
      ) {
        return [{
          nomenclature: record.nomenclature || "",
          make: record.make || "",
          model: record.model || "",
          serialNo: record.serialNo || "",
          idNo: record.idNo || "",
          scope: srfScope(record.type),
          serviceAt: record.type === "SRF OnSite" ? "Onsite" : record.type === "SRF Lab" ? "Lab" : "",
          range: record.range || "",
          quantity: 1,
          remarks: "",
          accessories: ""
        }];
      }

      return [];
    }

    function deviceSummary(record) {
      const devices = normalizeDevices(record);

      if (!devices.length) {
        return "-";
      }

      if (devices.length === 1) {
        return displayValue(devices[0].nomenclature);
      }

      return devices.length + " devices";
    }

    function renderDeviceRows(devices, serviceAt) {
      return normalizeDevices({ devices: devices }).map(function(device, index) {
        if ((serviceAt || device.serviceAt) === "Onsite") {
          return `
            <tr>
              <td>${index + 1}</td>
              <td>${escapeHtml(device.nomenclature)}</td>
              <td>${escapeHtml(device.quantity || 1)}</td>
              <td>${escapeHtml(displayValue(device.remarks))}</td>
            </tr>
          `;
        }
        return `
          <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(device.nomenclature)}</td>
            <td>${escapeHtml(device.make)}</td>
            <td>${escapeHtml(device.model)}</td>
            <td>${escapeHtml(device.serialNo)}</td>
            <td>${escapeHtml(device.idNo)}</td>
            <td>${escapeHtml(device.range)}</td>
            <td>${escapeHtml(displayValue(device.accessories))}</td>
            <td>${escapeHtml(device.scope || "Unassigned")}</td>
            <td>${escapeHtml(device.serviceAt || "—")}</td>
          </tr>
        `;
      }).join("");
    }

    function srfDeviceTable(record, tableClass) {
      const devices = normalizeDevices(record);
      const services = Array.from(new Set(devices.map(function(device) { return device.serviceAt; }).filter(Boolean)));
      if (services.length > 1) {
        return services.map(function(serviceAt) {
          return `<h4>${escapeHtml(serviceAt)} devices</h4>${srfDeviceTable({ devices: devices.filter(function(device) { return device.serviceAt === serviceAt; }) }, tableClass)}`;
        }).join("");
      }
      const serviceAt = devices.length && devices.every(function(device) { return device.serviceAt === "Onsite"; }) ? "Onsite" : "Lab";
      return `
        <table class="${tableClass || "deviceTable"}">
          <thead>
            ${serviceAt === "Onsite" ? `
              <tr><th>Sl.No.</th><th>Instrument name</th><th>Quantity</th><th>Remarks</th></tr>
            ` : `
              <tr><th>Sl.No.</th><th>Nomenclature</th><th>Make</th><th>Model</th><th>Serial.no</th><th>Id.No.</th><th>Range</th><th>Accessories</th><th>Scope</th><th>Service at</th></tr>
            `}
          </thead>
          <tbody>${renderDeviceRows(devices, serviceAt)}</tbody>
        </table>
      `;
    }

    function srfCombinationGroups(record) {
      const groups = {};
      normalizeDevices(record).forEach(function(device) {
        if (device.serviceAt && device.scope) groups[device.serviceAt + "|" + device.scope] = true;
      });
      return Object.keys(groups);
    }

    function getChecklistDefaults() {
      return {
        accessories: "",
        specificInstructions: "",
        calibrationAdjustments: "",
        calibrationDueFrequency: "",
        conformityRequired: "",
        conformityAcceptanceCriteria: "",
        decisionRuleManual: false,
        decisionRuleUncertainty: false,
        decisionRuleCustomerRequirement: false,
        decisionRulePassText: "",
        decisionRuleFailText: "",
        capacityNablScope: "",
        capacityNoSpecify: "",
        reviewedAcceptedBy: "",
        receiptCondition: "",
        probableCompletionDate: ""
      };
    }

    function ensureChecklist(record) {
      return Object.assign(getChecklistDefaults(), record || {});
    }

    function checkedAttr(value) {
      return value ? "checked" : "";
    }

    function selectedAttr(value, expected) {
      return value === expected ? "selected" : "";
    }

    function renderPdfCheck(label, checked, radio) {
      return `
        <span class="pdfCheck">
          <span class="pdfCheckBox" ${radio ? 'style="border-radius:50%"' : ""}>${checked ? (radio ? "&#8226;" : "x") : ""}</span>
          <span>${escapeHtml(label)}</span>
        </span>
      `;
    }

    function logout() {
      const logoutButton = document.getElementById("logoutBtn");
      const token = getSessionToken();

      logoutButton.disabled = true;
      logoutButton.textContent = "Logging out...";
      sessionStorage.removeItem("calibUser");
      sessionStorage.removeItem("calibRole");
      sessionStorage.removeItem("calibDesignation");
      sessionStorage.removeItem("calibSessionToken");

      portalRpc
        .withSuccessHandler(function(response) {
          if (response && response.html) {
            replaceDocument(response.html);
            return;
          }

          window.location.href = window.location.origin + window.location.pathname;
        })
        .withFailureHandler(function() {
          window.location.href = window.location.origin + window.location.pathname;
        })
        .logout(token);
    }

    let invoiceWorkspace = {records: [], quotations: []};
    let invoiceDraft = null;
    const invoiceSections = [
      {title:'Invoice information', caption:'Document date and location', keys:['invoiceDate']},
      {title:'Transportation & supply', caption:'Delivery and place of supply', keys:['transportationMode','vehicleNumber']},
      {title:'Details of receiver | Billed to', caption:'Billing party', keys:['customerName','customerBillingAddress','customerGstin','poReferenceNo','receiverState','receiverStateCode'],party:true},
      {title:'Details of consignee | Shipped to', caption:'Delivery party', keys:['consigneeName','consigneeAddress','consigneeContact','consigneeEmail'],party:true},
      {title:'Registration & export details', caption:'MSME and LUT information', keys:['msme','lutArn','lutDate']},
      {title:'Document references', caption:'Related service and commercial documents', keys:['dcReferenceNo','srfReferenceNo','quotationReferenceNo']},
      {title:'Tax & payment terms', caption:'Choose the applicable tax split and invoice terms', keys:['taxType','terms']}
    ];
    const invoiceFieldLabels = {invoiceDate:'Invoice date',supplierState:'State',supplierStateCode:'State code',transportationMode:'Transportation mode',vehicleNumber:'Vehicle number',placeOfSupply:'Place of supply',msme:'MSME',lutArn:'LUT ARN No.',lutDate:'LUT date',customerName:'Name',customerBillingAddress:'Address',customerGstin:'GSTIN',poReferenceNo:'P.O. ref no.',receiverState:'State',receiverStateCode:'State code',consigneeName:'Name',consigneeAddress:'Address',consigneeContact:'Contact details',consigneeEmail:'Email',consigneeState:'State',consigneeStateCode:'State code',dcReferenceNo:'DC no.',srfReferenceNo:'SRF no.',quotationReferenceNo:'Quotation no.',taxType:'Tax type',terms:'Terms and conditions'};
    const invoiceCopyOptions = ['Original for the Recipient','Duplicate for Supplier/ Transporter','Triplicate for Supplier'];
    function invoiceToday() { const now=new Date(); return new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10); }
    function applyInvoiceDefaults(fields) {
      const defaults={transportationMode:'By-hand',vehicleNumber:'By-hand',msme:'UDYAM-KR-02-0009152',lutArn:'AD2904260061953',lutDate:'2026-04-03'};
      Object.keys(defaults).forEach(key=>{if(!String(fields[key] || '').trim())fields[key]=defaults[key];});
    }
    function applyInvoiceItemDefaults(item) {
      if (invoiceText(item.quotationType) === 'calibration' && !String(item.hsnSac || '').trim()) item.hsnSac='998346';
    }
    const INVOICE_DEFAULT_TERMS='1. within 30 days Payment against material delivery.\n2. Interest at 15% is payable if the bill is not cleared on due date.\n3. Our responsibility ceases on delivery of goods/Certificates to the common carrier or the customer\'s representative.';
    function invoiceExpandedLines(item) {
      if(!item.billingLines || !item.billingLines.length)return [Object.assign({},item,{billingLines:undefined})];
      let remaining=Number(item.quantity || 0);
      return item.billingLines.map((line,index)=>{const quantity=index===item.billingLines.length-1?remaining:Math.min(remaining,Number(line.quantity || 0));remaining-=quantity;return Object.assign({},line,{quantity});}).filter(line=>line.quantity>0);
    }
    function consolidateInvoiceItems(items) {
      const groups=new Map();
      items.forEach((item,index)=>{
        const key=JSON.stringify([invoiceText(item.description) || 'blank-'+index,String(item.instrumentId || '').trim(),invoiceText(item.quotationType),String(item.hsnSac || '').trim(),invoiceText(item.unitType || 'Nos'),item.unitPrice==='' || item.unitPrice==null?'':Number(item.unitPrice),Number(item.discountPercent || 0),item.discountType || 'percent',item.discountType==='amount'?index:'',item.included!==false]);
        const existing=groups.get(key);
        if(!existing){groups.set(key,Object.assign({},item,{billingLines:item.billingLines?invoiceExpandedLines(item):undefined}));return;}
        existing.billingLines=invoiceExpandedLines(existing).concat(invoiceExpandedLines(item));
        existing.quantity=Number(existing.quantity || 0)+Number(item.quantity || 0);
        ['total','discountAmount','availableQuantity'].forEach(field=>{if(existing[field]!=null || item[field]!=null)existing[field]=Number(existing[field] || 0)+Number(item[field] || 0);});
        existing.details=[existing.details,item.details].filter(Boolean).join('\n\n');
        existing.srfNo=[...new Set(existing.billingLines.map(line=>line.srfNo).filter(Boolean))].join(', ');
        existing.deviceKey='';
      });
      return Array.from(groups.values());
    }
    function syncInvoiceShipping() {
      if(!invoiceDraft.fields.sameAsBilledTo)return;
      const fields=invoiceDraft.fields;
      const customer=(invoiceWorkspace.customers || []).find(customer=>invoiceDraft.billingCustomerRecordId?customer.recordId===invoiceDraft.billingCustomerRecordId:invoiceText(customer.name)===invoiceText(fields.customerName) && invoiceText(customer.billingAddress || customer.address)===invoiceText(fields.customerBillingAddress));
      const source=customer?invoiceCustomerFields(customer):invoiceDraft.sources && invoiceText(invoiceDraft.sources.quotation.customerName)===invoiceText(fields.customerName)?{consigneeContact:invoiceMappedSource(invoiceDraft.sources.quotation,'consigneeContact'),consigneeEmail:invoiceMappedSource(invoiceDraft.sources.quotation,'consigneeEmail')}:{};
      Object.assign(fields,{consigneeName:fields.customerName || '',consigneeAddress:fields.customerBillingAddress || '',consigneeContact:source.consigneeContact || '',consigneeEmail:source.consigneeEmail || ''});
      ['consigneeName','consigneeAddress','consigneeContact','consigneeEmail'].forEach(key=>{const input=document.getElementById('inv_'+key);if(input)input.value=fields[key];});
    }
    function setInvoiceShippingSame(checked) {
      captureInvoiceForm();invoiceDraft.fields.sameAsBilledTo=checked;
      syncInvoiceShipping();renderInvoiceForm();
    }
    function editInvoiceShippingField(key) {
      captureInvoiceForm();invoiceDraft.fields.sameAsBilledTo=false;
      invoiceDraft.partyEditing=invoiceDraft.partyEditing || {};invoiceDraft.partyEditing[3]=true;
      renderInvoiceForm();document.getElementById('inv_'+key).focus();
    }
    function invoiceGenerateButton() { return '<span aria-hidden="true" class="invoiceButtonIcon">＋</span><span>Generate invoice</span><span aria-hidden="true">→</span>'; }
    function invoiceText(value) { return String(value == null ? '' : value).trim().replace(/\s+/g, ' ').toLowerCase(); }
    function invoiceBadge(text) { return '<span class="statusPill" style="white-space:normal;background:' + (text === 'Matched' ? '#dcfce7;color:#166534' : '#fff3cd;color:#744d00') + '">' + escapeHtml(text) + '</span>'; }
    function loadInvoices() {
      loadDashboardMetrics();
      showLoading('Loading invoices', 'Loading invoices and quotations available for billing.');
      portalRpc.withSuccessHandler(function(r) {
        if (!r || !r.success) return showError('Invoices unavailable', r && r.message || 'Unable to load invoices.', 'loadInvoices()');
        invoiceWorkspace = r; renderInvoiceList();
      }).withFailureHandler(function(e) { showError('Invoices unavailable', e.message || 'Unable to contact server.', 'loadInvoices()'); }).getInvoiceList(getSessionToken());
    }
    let invoiceFilter={};
    function applyInvoiceFilters() { ['customer','item','type','search'].forEach(k=>invoiceFilter[k]=formValue('invoiceFilter_'+k));renderInvoiceList(); }
    function invoiceMatchesFilter(record) {
      return (!invoiceFilter.customer || invoiceText(record.customerName).includes(invoiceText(invoiceFilter.customer))) &&
        (!invoiceFilter.item || (record.items || []).some(i=>invoiceText(i.description).includes(invoiceText(invoiceFilter.item)))) &&
        (!invoiceFilter.type || (record.items || []).some(i=>i.quotationType===invoiceFilter.type)) &&
        (!invoiceFilter.search || invoiceText([record.invoiceNo,record.quotationNo].concat(record.srfNos || []).join(' ')).includes(invoiceText(invoiceFilter.search)));
    }
    function invoiceFiltersMarkup() { return `<section class="filterPanel"><div class="filterHeader"><strong>Invoice Filters</strong></div><div class="filterGrid">${[['customer','Customer'],['item','Item'],['search','Invoice / Quotation / SRF']].map(([key,label])=>`<label class="filterField">${label}<input type="search" id="invoiceFilter_${key}" value="${escapeHtml(invoiceFilter[key] || '')}"></label>`).join('')}<label class="filterField">Type<select id="invoiceFilter_type">${renderSelectOptions(QUOTATION_TYPE_OPTIONS,invoiceFilter.type,'All types')}</select></label><button class="primaryButton compactButton" onclick="applyInvoiceFilters()">Apply</button><button class="secondaryButton compactButton" onclick="invoiceFilter={};renderInvoiceList()">Clear</button></div></section>`; }
    let invoiceListArchived=false;
    function renderInvoiceList() {
      const sourceRecords=invoiceWorkspace.records || [];
      const records=sourceRecords.map((record,index)=>({record,index})).sort((a,b)=>documentNumberCompareDesc(a.record,b.record,'invoiceNo'));
      const active=records.filter(item=>!item.record.archivedAt).length;
      const archived=records.length-active;
      setContent(`${moduleMetricsMarkup("invoice")}<div class="invoiceHero"><div><span class="invoiceEyebrow">BILLING WORKSPACE</span><h2>${invoiceListArchived?'Archived / deleted invoices':'Invoices'}</h2><p>${invoiceListArchived?'Permanent history. Archived invoices are read-only and cannot be deleted again.':'Create, review and track your tax invoices.'}</p></div><div class="invoiceHeroActions"><button class="secondaryButton compactButton" onclick="openExportSummary('invoice')">Export summary</button><button class="primaryButton compactButton" onclick="showInvoiceModeDialog()">Generate invoice</button><button class="secondaryButton compactButton" onclick="loadInvoices()">Refresh</button></div></div><div class="formActions" style="margin-bottom:18px"><button class="${invoiceListArchived?'secondaryButton':'primaryButton'} compactButton" onclick="invoiceListArchived=false;renderInvoiceList()">Active invoices (${active})</button><button class="${invoiceListArchived?'primaryButton':'secondaryButton'} compactButton" onclick="invoiceListArchived=true;renderInvoiceList()">Archived / deleted (${archived})</button></div>
        ${invoiceFiltersMarkup()}<div class="tableWrap"><table><thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Quotation / SRFs</th><th>Total</th>${invoiceListArchived?'<th>Archived by / date</th>':''}<th>Actions</th></tr></thead><tbody>${records.filter(({record})=>Boolean(record.archivedAt)===invoiceListArchived && invoiceMatchesFilter(record)).map(({record:r,index:i})=>`<tr><td>${escapeHtml(r.invoiceNo)}</td><td>${escapeHtml(String(r.invoiceDate).slice(0,10))}</td><td>${escapeHtml(r.customerName)}</td><td>${escapeHtml([r.quotationNo].concat(r.srfNos || []).filter(Boolean).join(' / ') || 'Standalone')}</td><td>Rs ${formatCurrency(r.grandTotal)}</td>${invoiceListArchived?`<td>${escapeHtml(r.archivedBy || '')}<br>${escapeHtml(new Date(r.archivedAt).toLocaleString())}<div>${escapeHtml(r.archiveReason || '')}</div></td>`:''}<td><div class="listRowActions">${r.legacy?'':`${r.archivedAt?'':`<button class="quotationIconButton" type="button" title="Edit invoice" aria-label="Edit invoice" onclick="editInvoice(${i})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button>`}<button class="quotationIconButton" type="button" title="PDF Preview" aria-label="PDF Preview" onclick="previewInvoicePdf(${i})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l4 4V21.5H6z"></path><path d="M14 2.5v4h4M8.5 16.5h7M8.5 12.5h7"></path></svg></button>`}${CURRENT_IS_ADMIN && !r.archivedAt?`<button class="quotationIconButton danger" type="button" title="Delete invoice" aria-label="Delete invoice" onclick="confirmArchiveInvoice(${i})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"></path></svg></button>`:''}</div></td></tr>`).join('') || '<tr><td colspan="7">No invoices in this view.</td></tr>'}</tbody></table></div>`);
    }
    function confirmArchiveInvoice(index) {
      const record=invoiceWorkspace.records[index];if(!CURRENT_IS_ADMIN || !record || record.archivedAt)return;
      const old=document.getElementById('invoiceArchiveDialog');if(old)old.remove();
      const dialog=document.createElement('dialog');dialog.id='invoiceArchiveDialog';dialog.style.cssText='border:1px solid #ddd;border-radius:18px;padding:28px;width:min(540px,90vw)';
      dialog.innerHTML=`<h2>Delete invoice ${escapeHtml(record.invoiceNo)}?</h2><p>This moves the invoice to permanent, read-only history. Its SRF device quantities become available for invoicing again.</p><label class="field">Reason (optional)<textarea id="invoiceArchiveReason" maxlength="1000" rows="3"></textarea></label><p id="invoiceArchiveError" role="alert"></p><div class="formActions"><button class="secondaryButton" id="invoiceArchiveCancel" onclick="this.closest('dialog').close()">Keep invoice</button><button id="invoiceArchiveConfirm" style="background:#b42318" onclick="submitArchiveInvoice(${index})">Delete & archive</button></div>`;
      document.body.appendChild(dialog);dialog.showModal();document.getElementById('invoiceArchiveCancel').focus();
    }
    function submitArchiveInvoice(index) {
      const record=invoiceWorkspace.records[index],button=document.getElementById('invoiceArchiveConfirm');button.disabled=true;button.textContent='Archiving…';
      const fail=message=>{button.disabled=false;button.textContent='Delete & archive';document.getElementById('invoiceArchiveError').textContent=message;};
      portalRpc.withSuccessHandler(response=>{
        if(!response || !response.success)return fail(response && response.message || 'Unable to archive invoice.');
        document.getElementById('invoiceArchiveDialog').close();invoiceListArchived=true;loadInvoices();
      }).withFailureHandler(error=>fail(error.message)).archiveInvoice(record.invoiceNo,record.revision || 1,document.getElementById('invoiceArchiveReason').value,getSessionToken());
    }
    function showInvoiceModeDialog() {
      const old = document.getElementById('invoiceModeDialog'); if (old) old.remove();
      const dialog = document.createElement('dialog'); dialog.id = 'invoiceModeDialog'; dialog.style.cssText = 'border:0;border-radius:18px;padding:28px;max-width:560px;width:90%';
      dialog.innerHTML = `<h2>Generate invoice</h2><p>Choose how to prepare the invoice.</p><div class="formActions"><button class="primaryButton" onclick="document.getElementById('invoiceModeDialog').close();startInvoice('linked')">SRF based</button><button class="secondaryButton" onclick="document.getElementById('invoiceModeDialog').close();startInvoice('manual')">Without quotation / SRF</button><button class="secondaryButton" onclick="document.getElementById('invoiceModeDialog').close()">Cancel</button></div>`;
      document.body.appendChild(dialog); dialog.showModal();
    }
    function startInvoice(mode) {
      invoiceDraft = {mode: mode, fields: {invoiceDate:invoiceToday(),transportationMode:'By-hand',vehicleNumber:'By-hand',msme:'UDYAM-KR-02-0009152',lutArn:'AD2904260061953',lutDate:'2026-04-03',copyType:invoiceCopyOptions[0],taxType:'CGST + SGST'}, items: [], gstPercent: 18, requestId: 'invoice-' + Date.now() + '-' + Math.random().toString(36).slice(2)};
      showLoading(mode === 'manual' ? 'Preparing invoice' : 'Loading SRF balances', mode === 'manual' ? 'Loading customer and invoice details.' : 'Checking devices available for invoicing.');
      portalRpc.withSuccessHandler(function(response) {
        if (!response || !response.success) return showError('SRFs unavailable', response && response.message || 'Unable to load SRFs.', 'loadInvoices()');
        invoiceWorkspace=response;if(mode==='manual') renderInvoiceForm(); else renderInvoiceQuotationSelection();
      }).withFailureHandler(error=>showError('SRFs unavailable',error.message,'loadInvoices()')).getInvoiceWorkspace(getSessionToken());
    }
    function invoiceCustomerKey(q) { return q.customerId ? 'id:'+q.customerId : 'name:'+invoiceText(q.customerName); }
    let invoiceSrfSelection=new Set(), invoiceSrfCustomer='';
    function renderInvoiceQuotationSelection() {
      invoiceSrfSelection=new Set();invoiceSrfCustomer='';
      setContent(`<style>
        .invoiceSrfGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:16px;margin:20px 0}
        .invoiceSrfCard{display:block;border:1px solid #d6dce9;border-radius:14px;padding:20px;background:#fff;box-shadow:0 3px 12px #23345b0a;cursor:pointer;transition:border-color .15s,background .15s}
        .invoiceSrfCard:has(input:checked){border:2px solid #6545a5;padding:19px;background:#f5f0ff;box-shadow:0 0 0 3px #6545a512}
        .invoiceSrfCard:has(input:focus-visible){outline:3px solid #6545a5;outline-offset:3px}
        .invoiceSrfCard.isDisabled{background:#f1f2f5;color:#707786;box-shadow:none;cursor:default}
        .invoiceSrfTop{display:flex;align-items:center;gap:10px;justify-content:space-between}.invoiceSrfTop input{width:19px;height:19px;accent-color:#6545a5;flex-shrink:0}.invoiceSrfTop strong{font-size:16px;flex:1;min-width:0;overflow-wrap:anywhere}
        .invoiceSrfStatus{font-size:11px;font-weight:700;padding:5px 9px;border-radius:20px;background:#e5f5ee;color:#176246}.isDisabled .invoiceSrfStatus{background:#e1e4e9;color:#596273}
        .invoiceSrfCounts{display:flex;gap:24px;margin:18px 0 12px}.invoiceSrfCounts strong{font-size:24px;display:block;color:#263451}.invoiceSrfCounts small{color:#677287}.invoiceSrfProgress{height:5px;border-radius:5px;background:#e7eaf1;overflow:hidden;margin-bottom:14px}.invoiceSrfProgress span{display:block;height:100%;background:#7656ae}
        .invoiceSrfFooter{position:sticky;bottom:0;background:#fff;border:1px solid #dce0ea;border-radius:14px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;box-shadow:0 -4px 20px #25304b0a}
      </style><div class="invoiceHero"><div><span class="invoiceEyebrow">NEW INVOICE · STEP 1 OF 2</span><h2>Choose SRFs to invoice</h2><p>Select a customer and the SRFs to bill. Choose individual devices and quantities in the next step.</p></div></div><section class="filterPanel"><div class="filterGrid"><label class="field">Find customer<input id="invoiceCustomerSearch" type="search" placeholder="Search by name or customer ID" oninput="filterInvoiceCustomers()"></label><label class="field">Customer<select id="invoiceCustomer" onchange="filterInvoiceQuotations()"></select></label></div></section><section class="filterPanel" style="margin-top:16px"><div class="filterGrid"><label class="field">Search SRFs / devices<input id="invoiceSrfSearch" type="search" placeholder="SRF, quotation, device or serial number" oninput="filterInvoiceQuotations()"></label><label class="field">Billing status<select id="invoiceSrfStatus" onchange="filterInvoiceQuotations()"><option value="all">All SRFs</option><option value="available">Available to invoice</option><option value="partial">Partially invoiced</option><option value="complete">Fully invoiced</option></select></label></div><div class="formActions"><button class="secondaryButton compactButton" onclick="selectVisibleInvoiceSrfs()">Select available results</button><button class="secondaryButton compactButton" onclick="invoiceSrfSelection.clear();filterInvoiceQuotations()">Clear selection</button><span id="invoiceSrfResultCount" aria-live="polite"></span></div></section><div id="invoiceSrfChoices" class="invoiceSrfGrid"></div><div class="invoiceSrfFooter"><div><strong id="invoiceSelectionSummary">No SRFs selected</strong><div style="color:#677287;font-size:12px;margin-top:4px">Unselected devices remain available for a later invoice.</div></div><div class="formActions"><button class="secondaryButton" onclick="renderInvoiceList()">Back</button><button class="invoiceGenerateButton" id="invoiceLoadSources" disabled onclick="loadInvoiceSources()">Choose devices →</button></div></div><p id="invoiceSourceError" role="alert"></p>`);
      filterInvoiceCustomers();
    }
    function filterInvoiceCustomers() {
      const search=invoiceText(document.getElementById('invoiceCustomerSearch').value);
      const select=document.getElementById('invoiceCustomer'), current=select.value;
      const customers=[...new Map((invoiceWorkspace.srfs || []).filter(s=>invoiceText(s.customerName+' '+s.customerId).includes(search)).map(s=>[invoiceCustomerKey(s),s])).entries()];
      select.innerHTML='<option value="">Select customer</option>'+customers.map(([key,s])=>`<option value="${escapeHtml(key)}">${escapeHtml(s.customerName+' · '+(s.customerId || ''))}</option>`).join('');
      select.value=customers.some(([key])=>key===current)?current:'';
      filterInvoiceQuotations();
    }
    function filterInvoiceQuotations() {
      const key=document.getElementById('invoiceCustomer').value;
      if(key!==invoiceSrfCustomer){invoiceSrfSelection.clear();invoiceSrfCustomer=key;}
      const search=invoiceText(document.getElementById('invoiceSrfSearch').value);
      const status=document.getElementById('invoiceSrfStatus').value;
      const matches=(invoiceWorkspace.srfs || []).filter(s=>invoiceCustomerKey(s)===key).filter(s=>{
        const billing=s.billing || {};
        const searchable=[s.srfNo,s.quotationNo].concat((s.devices || []).map(device=>[device.nomenclature,device.serialNo,device.idNo].join(' '))).join(' ');
        return invoiceText(searchable).includes(search) && (status==='all' || status==='available' && s.invoiceReady || status==='partial' && s.invoiceReady && billing.remainingQuantity< billing.totalQuantity || status==='complete' && billing.totalQuantity>0 && billing.remainingQuantity===0);
      });
      document.getElementById('invoiceSrfResultCount').textContent=matches.length+' SRF(s) shown';
      document.getElementById('invoiceSrfChoices').innerHTML=matches.map(s=>{
        const billing=s.billing || {totalQuantity:0,remainingQuantity:0,invoices:[]};
        const disabled=!s.invoiceReady;
        const billed=Math.max(0,billing.totalQuantity-billing.remainingQuantity);
        const status=billing.needsReview?'Review previous billing':!billing.remainingQuantity?'Fully invoiced':!s.invoiceReady?'Not ready':billed?'Partially invoiced':'Ready to invoice';
        return `<div class="invoiceSrfCard ${disabled?'isDisabled':''}"><label class="invoiceSrfTop"><input type="checkbox" name="invoiceSrf" value="${escapeHtml(s.srfNo)}" ${disabled?'disabled':''} ${invoiceSrfSelection.has(s.srfNo)?'checked':''} onchange="toggleInvoiceSrf(this)"><strong>${escapeHtml(s.srfNo)}</strong><span class="invoiceSrfStatus">${escapeHtml(status)}</span></label><div class="invoiceSrfCounts"><div><strong>${billing.remainingQuantity}</strong><small>Available qty</small></div><div><strong>${billed}</strong><small>Invoiced qty</small></div><div><strong>${billing.totalQuantity}</strong><small>Total qty</small></div></div><div class="invoiceSrfProgress"><span style="width:${billing.totalQuantity?Math.min(100,billed/billing.totalQuantity*100):0}%"></span></div><div style="font-size:13px">${escapeHtml(s.quotationNo || 'No quotation · Enter rates manually')}</div>${billing.invoices.length?`<div style="font-size:12px;margin-top:8px">Previous invoices: ${escapeHtml(billing.invoices.join(', '))}</div>`:''}<details style="margin-top:14px;font-size:12px"><summary style="cursor:pointer;color:#6545a5;font-weight:600">Preview devices (${(billing.devices || []).length})</summary><div style="max-height:220px;overflow:auto;margin-top:10px">${(billing.devices || []).map(device=>`<div style="border-top:1px solid #ddd;padding:8px 0"><strong>${escapeHtml(device.nomenclature || 'Device')}</strong><br>${escapeHtml([device.serialNo,device.idNo].filter(Boolean).join(' · '))}<span style="display:block">${device.remainingQuantity} available / ${device.quantity} total</span></div>`).join('') || 'No device details available.'}</div></details></div>`;
      }).join('') || '<p style="padding:28px;color:#677287">Select a customer to see available SRFs and billing progress.</p>';
      updateInvoiceSrfSelection();
    }
    function toggleInvoiceSrf(input) {
      if(input.checked)invoiceSrfSelection.add(input.value);else invoiceSrfSelection.delete(input.value);
      updateInvoiceSrfSelection();
    }
    function selectVisibleInvoiceSrfs() {
      document.querySelectorAll('input[name=invoiceSrf]:not(:disabled)').forEach(input=>{input.checked=true;invoiceSrfSelection.add(input.value);});
      updateInvoiceSrfSelection();
    }
    function updateInvoiceSrfSelection() {
      const numbers=Array.from(invoiceSrfSelection);
      const quantity=(invoiceWorkspace.srfs || []).filter(srf=>numbers.includes(srf.srfNo) && invoiceCustomerKey(srf)===invoiceSrfCustomer).reduce((sum,srf)=>sum+Number((srf.billing || {}).remainingQuantity || 0),0);
      document.getElementById('invoiceLoadSources').disabled=!numbers.length;
      document.getElementById('invoiceSelectionSummary').textContent=numbers.length?numbers.length+' SRF(s) selected · '+quantity+' available quantity · '+numbers.join(', '):'No SRFs selected';
    }
    function loadInvoiceSources() {
      const numbers=Array.from(invoiceSrfSelection);
      if(!numbers.length)return;
      const selected=(invoiceWorkspace.srfs || []).find(srf=>invoiceCustomerKey(srf)===invoiceSrfCustomer && numbers.includes(srf.srfNo));
      if(!selected)return;
      const customer={customerId:selected.customerId,customerName:selected.customerName};
      const button=document.getElementById('invoiceLoadSources');button.disabled=true;
      const fail=message=>{button.disabled=false;document.getElementById('invoiceSourceError').textContent=message;};
      portalRpc.withSuccessHandler(function(response) {
        if(!response || !response.success)return fail(response && response.message || 'Unable to load SRFs.');
        invoiceDraft.sources=response.sources;invoiceDraft.sourceVersion=response.sourceVersion;
        invoiceDraft.srfNos=numbers;invoiceDraft.sourceCustomer=customer;invoiceDraft.quotationNo=response.sources.quotation.quotationNo;
        prepareInvoiceComparison();renderInvoiceForm();
      }).withFailureHandler(error=>fail(error.message)).getInvoiceSources(numbers,getSessionToken(),customer);
    }
    function invoiceSelectedCustomer() {
      const q=invoiceDraft.sources && invoiceDraft.sources.quotation;
      const list=invoiceWorkspace.customers || [];
      if(invoiceDraft.customerRecordId)return list.find(c=>c.recordId===invoiceDraft.customerRecordId);
      const id=q && q.customerId;
      const name=q && q.customerName || invoiceDraft.fields.customerName;
      const matches=list.filter(c=>id ? c.id===id : invoiceText(c.name)===invoiceText(name));
      return matches.length===1 ? matches[0] : null;
    }
    function invoiceCustomerFields(c) {
      const code=/^\d{2}/.test(c.gstin || '') ? c.gstin.slice(0,2) : '';
      return {customerName:c.name,customerBillingAddress:c.billingAddress || c.address || '',customerGstin:c.gstin || '',receiverState:c.state || '',receiverStateCode:code,consigneeName:c.name,consigneeAddress:c.serviceAddress || c.address || c.billingAddress || '',consigneeContact:[c.spocName || c.contactPerson,c.spocPhone || c.phone].filter(Boolean).join(' · '),consigneeEmail:c.spocEmail || c.email || '',consigneeState:c.state || '',consigneeStateCode:code};
    }
    function fillInvoiceCustomerGaps() {
      const c=invoiceSelectedCustomer();if(!c)return;
      invoiceDraft.customerRecordId=c.recordId;
      const mapped=invoiceCustomerFields(c);
      Object.keys(mapped).forEach(k=>{if(!invoiceDraft.fields[k])invoiceDraft.fields[k]=mapped[k];});
    }
    function chooseInvoiceCustomer(value) {
      const c=(invoiceWorkspace.customers || [])[Number(value)];if(!c || value==='')return;
      captureInvoiceForm();
      invoiceDraft.customerRecordId=c.recordId;
      invoiceDraft.fields.stateCodeManual=false;invoiceDraft.fields.receiverStateManual=false;
      Object.assign(invoiceDraft.fields,invoiceCustomerFields(c));
      invoiceDraft.partyEditing={};
      renderInvoiceForm();
    }
    function toggleInvoiceParty(section) {
      captureInvoiceForm();invoiceDraft.partyEditing=invoiceDraft.partyEditing || {};
      if(section===3 && !invoiceDraft.partyEditing[section])invoiceDraft.fields.sameAsBilledTo=false;
      invoiceDraft.partyEditing[section]=!invoiceDraft.partyEditing[section];renderInvoiceForm();
    }
    function addInvoiceCatalogItem() {
      const select=document.getElementById('invoiceCatalogItem');
      if(select.value==='')return;
      const item=(invoiceWorkspace.instruments || [])[Number(select.value)];if(!item)return;
      captureInvoiceForm();
      const line={description:item.name,quantity:1,unitPrice:'',discountPercent:0,unitType:'Nos',included:true,source:'Catalog',details:[item.rangeModel,item.scope].filter(Boolean).join(' · ')};
      const blank=invoiceDraft.items.findIndex(i=>!i.description && i.source==='Manual');
      if(blank>=0)invoiceDraft.items[blank]=line;else invoiceDraft.items.push(line);
      renderInvoiceForm();
    }
    function invoiceMappedSource(record, key) {
      const mapping = {
        customerName:()=>record.customerName,
        customerBillingAddress:()=>record.customerBillingAddress || record.customerAddress,
        customerGstin:()=>record.customerGstin,
        consigneeName:()=>record.customerName,
        consigneeAddress:()=>record.customerServiceAddress || record.reportingAddress || record.customerAddress,
        consigneeContact:()=>[record.customerSpocName || record.customerContactPerson,record.customerSpocPhone || record.customerPhone].filter(Boolean).join(' · '),
        consigneeEmail:()=>record.customerSpocEmail || record.customerEmail,
        dcReferenceNo:()=>record.dcReferenceNo
      };
      return mapping[key] ? mapping[key]() || '' : '';
    }
    function invoiceSourceValues(key) {
      const sources = invoiceDraft.sources;
      return (sources.quotations || [sources.quotation]).map(quote=>({label:'Quotation '+(quote.quotationNo || ''),value:invoiceMappedSource(quote,key)})).concat(sources.srfs.map(s=>({label:s.srfNo, value:invoiceMappedSource(s,key)})));
    }
    function invoiceSpecified(value) {
      const text=invoiceText(value);
      return /^(?:[-–—]+|n\/?a|not applicable|not specified|nil)$/.test(text)?'':text;
    }
    function invoiceDeviceCompatible(item,device) {
      const name=invoiceText(device.nomenclature || device.description);
      return !!name && [invoiceText(item.description),invoiceText([item.description,item.instrumentRemarks].filter(Boolean).join(' '))].includes(name);
    }
    function invoiceSourceConflict(key) {
      const sources=invoiceDraft.sources;
      const records=(sources.quotations || [sources.quotation]).concat(sources.srfs);
      const differs=values=>new Set(values.filter(Boolean)).size>1;
      if(key==='consigneeContact') {
        const phone=value=>{let digits=String(value || '').replace(/[^0-9]/g,'');if(digits.length===12 && digits.startsWith('91'))digits=digits.slice(2);if(digits.length===11 && digits.startsWith('0'))digits=digits.slice(1);return digits;};
        return differs(records.map(r=>invoiceSpecified(r.customerSpocName || r.customerContactPerson))) || differs(records.map(r=>phone(r.customerSpocPhone || r.customerPhone)));
      }
      return differs(invoiceSourceValues(key).map(v=>invoiceSpecified(v.value)));
    }
    function refreshInvoiceComparisonLabels() {
      const draft=invoiceDraft;if(!draft.sources)return;
      let comparison;
      try {
        invoiceDraft={sources:draft.sources,fields:{},items:[]};prepareInvoiceComparison();comparison=invoiceDraft.items;
      } finally { invoiceDraft=draft; }
      draft.items.forEach(item=>{
        if(!['Device details differ','Matched','Quantity mismatch'].includes(item.source))return;
        const matches=comparison.filter(c=>invoiceText(c.description)===invoiceText(item.description));
        if(matches.length && matches.every(c=>c.source===matches[0].source)) {item.source=matches[0].source;item.quotationQuantity=matches[0].quotationQuantity;item.srfQuantity=matches[0].srfQuantity;}
      });
    }
    function prepareInvoiceComparison() {
      const q = invoiceDraft.sources.quotation, srfs = invoiceDraft.sources.srfs;
      Object.keys(invoiceFieldLabels).forEach(function(key) {
        if (['invoiceDate','transportationMode','vehicleNumber','msme','lutArn','lutDate'].includes(key)) return;
        const records = key.indexOf('consignee') === 0 ? srfs.concat([q]) : [q].concat(srfs);
        invoiceDraft.fields[key] = records.map(r=>invoiceMappedSource(r,key)).find(Boolean) || '';
      });
      invoiceDraft.fields.dcReferenceNo = [...new Set(srfs.map(s=>s.dcReferenceNo).filter(Boolean))].join(', ');
      invoiceDraft.fields.srfReferenceNo = srfs.map(s=>s.srfNo).join(', ');
      invoiceDraft.fields.quotationReferenceNo = q.quotationNo;
      invoiceDraft.fields.terms = INVOICE_DEFAULT_TERMS;
      invoiceDraft.fields.taxType = 'CGST + SGST';
      fillInvoiceCustomerGaps();
      invoiceDraft.gstPercent = q.gstPercent == null ? 18 : q.gstPercent;
      if (invoiceDraft.sources.quotations) { prepareInvoiceSrfItems(); return; }
      const devices = srfs.flatMap(s=>normalizeDevices(s).map(d=>Object.assign({},d,{srfNo:s.srfNo})));
      const assigned = new Set();
      const items = q.items || [];
      const matches = items.map(item=>devices.filter((device,index)=>{
        if(!invoiceDeviceCompatible(item,device))return false;
        assigned.add(index);return true;
      }));
      const individual = items.some(i=>i.discountPercent != null);
      invoiceDraft.items = items.map(function(item,i) {
        const matched = matches[i];
        const qty = matched.reduce((sum,d)=>sum + Number(d.quantity || 1),0);
        const quotationQty=items.filter(other=>invoiceText(other.description)===invoiceText(item.description)).reduce((sum,other)=>sum+Number(other.quantity || 0),0);
        const status = !matched.length ? 'Missing in SRF / match needs review' : qty !== quotationQty ? 'Quantity mismatch' : 'Matched';
        return {description:[item.description,item.instrumentRemarks].filter(Boolean).join(' '), quantity:item.quantity, unitPrice:item.unitPrice, discountType:item.discountType || 'percent',discountValue:Number(item.discountValue || 0),discountPercent:individual ? Number(item.discountPercent || 0) : Number(q.discountPercent || 0), unitType:item.unitType || 'Nos', hsnSac:item.hsnSac || '', included:true, source:status, quotationQuantity:quotationQty, srfQuantity:qty, details:invoiceDetailText({quotation:item, srfDevices:matched})};
      });
      devices.forEach(function(d,i) { if (!assigned.has(i)) invoiceDraft.items.push({description:d.nomenclature || 'SRF service', quantity:Number(d.quantity || 1), unitPrice:'', discountPercent:0, unitType:'Nos', included:true, source:'Missing in quotation / match needs review', quotationQuantity:0, srfQuantity:Number(d.quantity || 1), details:invoiceDetailText(d)}); });
      (q.charges || []).forEach(c=>invoiceDraft.items.push({description:c.type, quantity:c.quantity || 1, unitPrice:c.unitPrice == null ? c.amount : c.unitPrice, discountPercent:0, unitType:'Service', included:true, source:'Quotation charge — not itemized in SRF', details:invoiceDetailText(c)}));
    }
    function prepareInvoiceSrfItems() {
      const sources=invoiceDraft.sources;
      invoiceDraft.items=[];
      sources.srfs.forEach(srf=>{
        const quotes=sources.quotations.filter(quote=>srf.quotationNo?quote.quotationNo===srf.quotationNo:quote.srfNo===srf.srfNo);
        (srf.billing ? srf.billing.devices.filter(device=>device.remainingQuantity>0) : normalizeDevices(srf)).forEach(device=>{
          const matches=quotes.flatMap(quote=>(quote.items || []).filter(item=>invoiceDeviceCompatible(item,device)).map(item=>({quote,item})));
          const match=matches.length===1?matches[0]:null;
          const item=match?match.item:{};
          invoiceDraft.items.push({description:device.nomenclature || device.description || 'SRF service',deviceKey:device.deviceKey || '',srfNo:srf.srfNo,availableQuantity:device.remainingQuantity == null?Number(device.quantity || 1):device.remainingQuantity,quantity:device.remainingQuantity == null?Number(device.quantity || 1):device.remainingQuantity,unitPrice:match?item.unitPrice:'',discountType:match?item.discountType || 'percent':'percent',discountValue:match && item.discountType==='amount'?Math.round(Number(item.discountValue || 0)*Number(device.remainingQuantity == null?device.quantity || 1:device.remainingQuantity)/Number(item.quantity || 1)*100)/100:0,discountPercent:match?Number(item.discountPercent == null?match.quote.discountPercent || 0:item.discountPercent):0,unitType:item.unitType || 'Nos',hsnSac:item.hsnSac || '',quotationType:item.quotationType || (quotes.length===1?quotes[0].type:'') || '',included:true,source:match?'Matched':matches.length?'Multiple quotation matches — enter rate manually':'Missing in quotation / match needs review',details:invoiceDetailText({srfNo:srf.srfNo,quotationNo:match?match.quote.quotationNo:srf.quotationNo,device:device,quotationItem:match?item:null})});
        });
      });
      sources.quotations.forEach(quote=>(quote.charges || []).forEach(charge=>invoiceDraft.items.push({description:charge.type,quantity:charge.quantity || 1,unitPrice:charge.unitPrice == null?charge.amount:charge.unitPrice,discountPercent:0,unitType:'Service',quotationType:quote.type || '',included:false,source:'Quotation charge — review before including',details:invoiceDetailText({quotationNo:quote.quotationNo,charge:charge})})));
    }
    function invoiceDetailText(value, depth) {
      const indent = '  '.repeat(depth || 0);
      return Object.keys(value || {}).filter(k=>value[k] !== '' && value[k] != null).map(function(k) {
        const label = k.replace(/([A-Z])/g, ' $1');
        return indent + label.charAt(0).toUpperCase() + label.slice(1) + ': ' + (typeof value[k] === 'object' ? '\n' + invoiceDetailText(value[k], (depth || 0) + 1) : String(value[k]));
      }).join('\n');
    }
    function invoiceReadable(value) {
      if (value == null || value === '') return '—';
      if (typeof value !== 'object') return escapeHtml(String(value));
      return '<div style="overflow:auto;max-height:380px"><table><tbody>' + Object.keys(value).map(k=>'<tr><th style="vertical-align:top">' + escapeHtml(k.replace(/([A-Z])/g,' $1')) + '</th><td>' + invoiceReadable(value[k]) + '</td></tr>').join('') + '</tbody></table></div>';
    }
    function invoiceField(key, fields, readOnly) {
      const value=fields[key] || '';
      const required=['customerName','customerBillingAddress','invoiceDate'].includes(key);
      const isAddress=key === 'customerBillingAddress' || key === 'consigneeAddress' || key === 'terms';
      const isDate=key === 'invoiceDate' || key === 'lutDate';
      const party=invoiceSections[2].keys.includes(key)?2:invoiceSections[3].keys.includes(key)?3:null;
      const partyLocked=!readOnly && party!==null && !!value && !(invoiceDraft.partyEditing || {})[party];
      const locked=(key==='receiverState'?!fields.receiverStateManual:key==='receiverStateCode'?!fields.stateCodeManual:partyLocked) || (!readOnly && invoiceDraft.sources && ['srfReferenceNo','quotationReferenceNo'].includes(key));
      let comparison='';
      if (!readOnly && invoiceDraft.sources) {
        const vals=invoiceSourceValues(key), present=vals.filter(v=>v.value);
        const missing=vals.filter(v=>!v.value).map(v=>v.label);
        const different=invoiceSourceConflict(key);
        if (present.length && (missing.length || different)) comparison=`<details class="invoiceFieldComparison"><summary>${different ? 'Different source values' : 'Not provided in '+escapeHtml(missing.join(', '))}</summary>${vals.map(v=>`<div><strong>${escapeHtml(v.label)}:</strong> ${escapeHtml(String(v.value || '—'))}</div>`).join('')}</details>`;
      }
      const control=readOnly ? `<div class="invoiceReadValue">${escapeHtml(String(value || '—'))}</div>` : key === 'taxType' ? `<select id="inv_taxType">${['CGST + SGST','IGST'].map(t=>`<option ${value===t ? 'selected' : ''}>${t}</option>`).join('')}</select>` : isAddress ? `<textarea id="inv_${key}" rows="3" ${required ? 'required' : ''} ${locked ? 'readonly' : ''}>${escapeHtml(value)}</textarea>` : `<input id="inv_${key}" type="${isDate ? 'date' : 'text'}" value="${escapeHtml(value)}" ${required ? 'required' : ''} ${locked ? 'readonly' : ''}>`;
      return `<label class="field ${isAddress ? 'invoiceAddressField' : ''}"><span>${escapeHtml(invoiceFieldLabels[key])}${required && !readOnly ? ' *' : ''}</span>${control}${!readOnly && key==='receiverState'?'<button type="button" class="inlineTextButton" onclick="editInvoiceStateName()" aria-label="Edit state name">✎</button>':''}${!readOnly && key==='receiverStateCode'?'<button type="button" class="inlineTextButton" onclick="editInvoiceStateCode()" aria-label="Edit state code">✎</button>':''}${!readOnly && party===3?`<button type="button" class="secondaryButton compactButton" data-field="${key}" onclick="editInvoiceShippingField(this.dataset.field)" aria-label="Edit ${escapeHtml(invoiceFieldLabels[key])}">✎ Edit</button>`:''}${comparison}</label>`;
    }
    function invoiceSectionMarkup(fields, readOnly, invoiceNo) {
      return `<div class="invoiceSections">${invoiceSections.map((section,i)=>`<section id="invoiceSection${i}" class="invoiceSection ${section.party ? 'invoicePartySection' : 'invoiceWideSection'}"><div class="invoiceSectionHeading"><span class="invoiceSectionNumber">${String(i+1).padStart(2,'0')}</span><div><h3>${escapeHtml(section.title)}</h3><p>${escapeHtml(section.caption)}</p></div>${!readOnly && section.party ? `<button type="button" class="secondaryButton" style="margin-left:auto" onclick="toggleInvoiceParty(${i})" aria-label="${(invoiceDraft.partyEditing || {})[i] ? 'Lock' : 'Edit'} ${i===2 ? 'billing' : 'shipping'} details">${(invoiceDraft.partyEditing || {})[i] ? '✓ Done' : '✎ Edit'}</button>` : ''}</div>${!readOnly && section.party ? invoicePartyPicker(i) : ''}<div class="invoiceFields">${i===0 ? `<label class="field"><span>Invoice no.</span><input readonly value="${escapeHtml(invoiceNo || '')}" placeholder="Assigned when generated"><small>Automatically assigned</small></label>` : ''}${i===3 && !readOnly?`<label style="grid-column:1/-1"><input type="checkbox" ${fields.sameAsBilledTo?'checked':''} onchange="setInvoiceShippingSame(this.checked)"> Same as billed to</label>`:''}${section.keys.map(k=>(section.party && ['customerGstin','consigneeContact'].includes(k)?'<div style="grid-column:1/-1;border-top:1px solid #b5b8c2;margin:6px 0"></div>':'')+invoiceField(k,fields,readOnly)).join('')}</div></section>`).join('')}</div>`;
    }
    function renderInvoiceOverview() {
      const d=invoiceDraft, included=d.items.filter(i=>i.included);
      const round=v=>Math.round(v*100)/100;
      const taxable=round(included.reduce((sum,i)=>{const gross=round(Number(i.quantity || 0)*Number(i.unitPrice || 0));return sum+round(gross-quotationItemDiscountAmount(i));},0));
      const rawTotal=round(taxable+round(taxable*Number(d.gstPercent || 0)/100));
      const total=d.roundOffEnabled?Math.round(rawTotal):rawTotal;
      const unpriced=included.filter(i=>i.unitPrice==='' || i.unitPrice==null);
      const safeAmount=Number.isFinite(total) ? 'Rs '+formatCurrency(total) : 'Check quantities and rates';
      const customer=d.fields.customerName || 'Customer not entered yet';
      const notes=[];
      function itemNames(items) { return items.slice(0,3).map(i=>i.description || 'Unnamed item').join(', ')+(items.length>3?' and '+(items.length-3)+' more':''); }
      if(d.sources) {
        const q=d.sources.quotation, srfs=d.sources.srfs;
        const onlyQuotation=d.items.filter(i=>String(i.source).indexOf('Missing in SRF')===0);
        const onlySrf=d.items.filter(i=>String(i.source).indexOf('Missing in quotation')===0);
        const quantity=d.items.filter(i=>i.source==='Quantity mismatch');
        const details=d.items.filter(i=>i.source==='Device details differ');
        const charges=d.items.filter(i=>String(i.source).indexOf('Quotation charge')===0);
        if(!srfs.length)notes.push('No SRF is linked to this quotation. Review the devices and services before billing.');
        if(onlyQuotation.length)notes.push('Quotation items without a confirmed SRF match: '+itemNames(onlyQuotation)+'.');
        if(onlySrf.length)notes.push('SRF items without a confirmed quotation match: '+itemNames(onlySrf)+'. Review their rates before billing.');
        if(quantity.length)notes.push('Quantities differ: '+quantity.slice(0,3).map(i=>(i.description || 'Item')+(i.quotationQuantity != null && i.srfQuantity != null ? ' (quotation '+i.quotationQuantity+', SRF '+i.srfQuantity+')' : '')).join('; ')+(quantity.length>3?'; and '+(quantity.length-3)+' more':'')+'.');
        if(details.length)notes.push('Device specifications or service locations differ: '+itemNames(details)+'.');
        if(charges.length)notes.push('Quotation charges are not itemized in the SRF: '+itemNames(charges)+'.');
        const labels={customerName:'Customer name',customerBillingAddress:'Billing address',customerGstin:'GSTIN',consigneeName:'Consignee name',consigneeAddress:'Shipping address',consigneeContact:'Contact details',consigneeEmail:'Email',dcReferenceNo:'DC reference'};
        const different=[], missingQuote=[], missingSrf=[];
        Object.keys(labels).forEach(function(key) {
          const vals=invoiceSourceValues(key), present=vals.filter(v=>invoiceText(v.value));
          if(invoiceSourceConflict(key))different.push(labels[key]);
          if(present.length && !invoiceText(vals[0].value))missingQuote.push(labels[key]);
          if(present.length && vals.slice(1).some(v=>!invoiceText(v.value)))missingSrf.push(labels[key]);
        });
        if(different.length)notes.push('Fields with different values: '+different.join(', ')+'. Open the highlighted field to compare both values.');
        if(missingQuote.length)notes.push('Available in the SRF but missing from the quotation: '+missingQuote.join(', ')+'.');
        if(missingSrf.length)notes.push('Not provided in one or more linked SRFs: '+missingSrf.join(', ')+'.');
        const changedParties=['customerName','customerBillingAddress','consigneeName','consigneeAddress'].filter(key=>{
          const original=invoiceMappedSource(key.indexOf('consignee')===0 && srfs.length ? srfs[0] : q,key);
          return original && invoiceText(d.fields[key])!==invoiceText(original);
        });
        if(changedParties.length)notes.push('Invoice customer details differ from the linked documents: '+changedParties.map(k=>({customerName:'billed-to name',customerBillingAddress:'billing address',consigneeName:'shipped-to name',consigneeAddress:'shipping address'})[k]).join(', ')+'. Confirm the intended customer before saving.');
        notes.forEach((text,i)=>{notes[i]={text:text,attention:true};});
        if(!notes.length)notes.push('No differences were found in the compared customer fields, devices and quantities.');
        if(d.sources.srfs.some(srf=>srf.billing))notes.push('This invoice bills only the checked devices and entered quantities. The remaining SRF balance stays available for later invoices.');
        const quoteValue=Number(q.grandTotal);
        if(q.grandTotal != null && Number.isFinite(quoteValue) && Number.isFinite(total)) {
          const diff=round(total-quoteValue);
          notes.push({text:diff===0 ? 'The current invoice value matches the quotation value.' : 'The current invoice is Rs '+formatCurrency(Math.abs(diff))+' '+(diff>0?'higher':'lower')+' than the quotation (Rs '+formatCurrency(quoteValue)+').',attention:diff!==0});
        }
      } else notes.push('This is a standalone invoice. Quotation and SRF comparison is not available.');
      if(unpriced.length)notes.unshift({text:'Rates still need to be entered for '+unpriced.length+' selected item(s): '+itemNames(unpriced)+'. The current total treats these missing rates as zero.',attention:true});
      const replaced=d.items.filter(i=>String(i.source).indexOf('Replacement')===0);
      const adjusted=d.items.filter(item=>item.included && item.deviceKey && Number(item.quantity)!==Number(item.availableQuantity == null ? item.srfQuantity == null ? item.quantity : item.srfQuantity : item.availableQuantity));
      if(adjusted.length)notes.push({text:'Invoice quantities differ from the SRF balance for: '+itemNames(adjusted)+'. The entered quantities will be billed; the original SRF stays unchanged.',attention:true});
      if(replaced.length)notes.push({text:'Devices replaced in this invoice: '+itemNames(replaced)+'. Review the selected devices and rates against the source PDFs.',attention:true});
      const excluded=d.items.length-included.length;
      if(excluded)notes.push(excluded+' item(s) are excluded from billing. Source differences above remain visible for review.');
      const refs=d.sources ? d.sources.quotation.quotationNo+' · '+d.sources.srfs.length+' linked SRF(s)' : 'Standalone';
      const host=document.getElementById('invoiceOverview');if(!host)return;
      host.innerHTML=`<div class="invoiceOverviewHeading"><span aria-hidden="true">✦</span><div><h3>AI summary - Tax invoice overview</h3><p>Based on the selected documents and your current invoice entries.</p></div></div><div class="invoiceOverviewMetrics"><div><span>Customer</span><strong>${escapeHtml(customer)}</strong></div><div><span>${unpriced.length ? 'Current value · rates pending' : 'Invoice value · including GST'}</span><strong>${escapeHtml(safeAmount)}</strong></div><div><span>Items to bill</span><strong>${included.length} line(s)${excluded ? ' · '+excluded+' excluded' : ''}</strong></div></div><p class="invoiceOverviewSources">${escapeHtml(refs)}</p><ul>${notes.map(note=>'<li class="'+(note.attention ? 'invoiceOverviewWarning' : '')+'">'+(note.attention ? '<strong>Needs review: </strong>' : '')+escapeHtml(typeof note==='string' ? note : note.text)+'</li>').join('')}</ul>`;
    }

    let invoiceOnboardingSection=2;
    function openCustomerOnboardingFromInvoice(section) {
      const name=document.getElementById('invoicePartySearch'+section).value;
      captureInvoiceForm();invoiceOnboardingSection=section;editingCustomerRecordId='';customerOnboardingDraft={name};showCustomerOnboardingForm('invoice');
    }
    function invoicePartyPicker(section) {
      const name=section===2?'billing':'shipping';
      return '<div class="invoicePartyPicker" style="padding:16px;background:#f1eaf5"><label class="field">Search existing '+name+' customer<input type="search" id="invoicePartySearch'+section+'" placeholder="Search name, customer ID or GSTIN" oninput="filterInvoicePartyCustomers('+section+')"></label><label class="field">Select '+name+' customer<select id="invoicePartyCustomer'+section+'" onchange="chooseInvoicePartyCustomer('+section+',this.value)"><option value="">Select an existing customer</option>'+invoicePartyOptions(section,'')+'</select></label><button type="button" class="inlineTextButton" aria-haspopup="dialog" onclick="openCustomerOnboardingFromInvoice('+section+')">Onboard Customer</button><small>Selection fills these fields only. Use ✎ Edit for invoice-specific corrections.</small></div>';
    }
    function invoicePartyOptions(section,search) {
      return (invoiceWorkspace.customers || []).map((c,i)=>({c,i})).filter(x=>invoiceText([x.c.name,x.c.id,x.c.gstin].join(' ')).includes(invoiceText(search))).map(x=>'<option value="'+x.i+'">'+escapeHtml(x.c.name+(x.c.id?' · '+x.c.id:''))+'</option>').join('');
    }
    function filterInvoicePartyCustomers(section) {
      document.getElementById('invoicePartyCustomer'+section).innerHTML='<option value="">Select an existing customer</option>'+invoicePartyOptions(section,document.getElementById('invoicePartySearch'+section).value);
    }
    function chooseInvoicePartyCustomer(section,index) {
      if(index==='')return;const c=(invoiceWorkspace.customers || [])[Number(index)];if(!c)return;
      captureInvoiceForm();const mapped=invoiceCustomerFields(c);
      if(section===2){invoiceDraft.billingCustomerRecordId=c.recordId;invoiceDraft.fields.stateCodeManual=false;invoiceDraft.fields.receiverStateManual=false;}
      if(section===3)invoiceDraft.fields.sameAsBilledTo=false;
      invoiceSections[section].keys.forEach(k=>{if(Object.prototype.hasOwnProperty.call(mapped,k))invoiceDraft.fields[k]=mapped[k];});
      syncInvoiceShipping();
      invoiceDraft.partyEditing=invoiceDraft.partyEditing || {};invoiceDraft.partyEditing[section]=false;
      renderInvoiceForm();
    }
    function invoiceTabState(id) {
      if(id==='invoiceDetails')return JSON.parse(JSON.stringify(invoiceDraft.fields));
      if(id==='invoiceDevices')return JSON.parse(JSON.stringify({items:invoiceDraft.items,gstPercent:invoiceDraft.gstPercent,roundOffEnabled:invoiceDraft.roundOffEnabled,addSignature:invoiceDraft.addSignature,reviewed:invoiceDraft.reviewed}));
      const index=Number(id.replace('invoiceSection','')), section=invoiceSections[index];
      const state={};if(section)section.keys.concat(index===0?['copyType']:index===3?['sameAsBilledTo']:[]).forEach(k=>state[k]=invoiceDraft.fields[k] || '');
      return state;
    }
    let invoicePendingTab=null;
    function invoiceTabChanges(id) {
      const previous=(invoiceDraft.tabBaseline || {})[id];if(!previous)return [];
      const current=invoiceTabState(id);
      return Object.keys(current).filter(key=>JSON.stringify(current[key])!==JSON.stringify(previous[key])).map(key=>({key,label:invoiceFieldLabels[key] || {items:'Devices, selections and pricing',gstPercent:'GST percentage',addSignature:'Add signature',reviewed:'Source review confirmation',copyType:'Invoice copy'}[key] || key}));
    }
    function updateInvoiceDraftControls() {
      invoiceTabDefinitions().forEach(tab=>{
        const changes=invoiceTabChanges(tab.id);
        const indicator=document.getElementById('dirty_'+tab.id);
        if(indicator){indicator.hidden=!changes.length;indicator.textContent=' ●';indicator.title='Unsaved tab changes';}
        const status=document.getElementById('draftStatus_'+tab.id);
        if(status)status.textContent=changes.length?changes.length+' changed field group(s) · Not saved to draft':'No pending tab changes';
        ['keep_','discard_'].forEach(prefix=>{const button=document.getElementById(prefix+tab.id);if(button)button.disabled=!changes.length;});
      });
    }
    function saveInvoiceTabDraft(id) {
      captureInvoiceForm();invoiceDraft.tabBaseline=invoiceDraft.tabBaseline || {};
      invoiceDraft.tabBaseline[id]=invoiceTabState(id);updateInvoiceDraftControls();
      const status=document.getElementById('draftStatus_'+id);if(status)status.textContent='Saved to this draft. Submit the invoice to save permanently.';
    }
    function showInvoiceTabDecision(id,focus,discardOnly) {
      const current=invoiceDraft.activeTab;
      invoicePendingTab={id,focus,current};
      const old=document.getElementById('invoiceTabConsent');if(old)old.remove();
      const dialog=document.createElement('dialog');dialog.id='invoiceTabConsent';dialog.setAttribute('aria-labelledby','invoiceTabDecisionTitle');
      const title=invoiceTabDefinitions().find(tab=>tab.id===current).label;
      const changes=invoiceTabChanges(current);
      dialog.innerHTML=`<span class="invoiceEyebrow">${escapeHtml(title.toUpperCase())}</span><h2 id="invoiceTabDecisionTitle">${discardOnly?'Discard tab changes?':'Save changes before moving on?'}</h2><p>${discardOnly?'This restores the last saved draft values for this tab.':'Choose what to do with your changes in this tab.'}</p><div style="background:#f5f2fa;border:1px solid #e0d8eb;border-radius:12px;padding:14px 18px"><strong>${changes.length} changed field group(s)</strong><ul>${changes.map(change=>'<li>'+escapeHtml(change.label)+'</li>').join('')}</ul></div><p style="font-size:12px;color:#677287">Saving a tab updates this draft only. Use Generate invoice or Save changes to save the invoice permanently.</p><div class="formActions"><button class="secondaryButton" data-action="stay" onclick="resolveInvoiceTab(this.dataset.action)">Continue editing</button><button class="secondaryButton" style="color:#b42318" data-action="discard" onclick="resolveInvoiceTab(this.dataset.action)">Discard ${discardOnly?'changes':'& continue'}</button>${discardOnly?'':'<button class="primaryButton" data-action="keep" onclick="resolveInvoiceTab(this.dataset.action)">Save to draft & continue</button>'}</div>`;
      dialog.addEventListener('cancel',()=>{invoicePendingTab=null;});
      document.body.appendChild(dialog);dialog.showModal();dialog.querySelector('[data-action="stay"]').focus();
    }
    function discardInvoiceTabDraft(id) {
      captureInvoiceForm();if(!invoiceTabChanges(id).length)return;
      showInvoiceTabDecision(id,false,true);
    }
    function requestInvoiceTab(id,focus) {
      captureInvoiceForm();const current=invoiceDraft.activeTab;
      updateInvoiceDraftControls();
      if(id===current)return;
      if(invoiceDraft.tabBaseline && JSON.stringify(invoiceTabState(current))!==JSON.stringify(invoiceDraft.tabBaseline[current])) {
        showInvoiceTabDecision(id,focus,false);return;
      }
      selectInvoiceTab(id,focus);
    }
    function resolveInvoiceTab(action) {
      const pending=invoicePendingTab;document.getElementById('invoiceTabConsent').close();
      invoicePendingTab=null;
      if(!pending || action==='stay')return;
      if(action==='discard') {
        const saved=JSON.parse(JSON.stringify(invoiceDraft.tabBaseline[pending.current]));
        if(pending.current==='invoiceDevices')Object.assign(invoiceDraft,saved);else Object.assign(invoiceDraft.fields,saved);
        renderInvoiceForm();
      }
      invoiceDraft.tabBaseline[pending.current]=invoiceTabState(pending.current);
      selectInvoiceTab(pending.id,pending.focus);invoicePendingTab=null;
      updateInvoiceDraftControls();
    }
    function invoicePriceHistoryText(description) {
      const key = quotationHistoryKey(description);
      if (!key) return 'Enter an instrument or service to see previous invoice rates.';
      const matches = [];
      (invoiceWorkspace.records || []).forEach(function(record) {
        if (record.archivedAt || !record.invoiceNo || (invoiceDraft && record.invoiceNo === invoiceDraft.invoiceNo)) return;
        (record.items || []).forEach(function(item) {
          if (item.included === false || quotationHistoryKey(item.description) !== key || item.unitPrice === '' || item.unitPrice == null || !Number.isFinite(Number(item.unitPrice))) return;
          matches.push({record: record, item: item});
        });
      });
      matches.sort(function(a, b) { return (Date.parse(b.record.invoiceDate || b.record.createdAt) || 0) - (Date.parse(a.record.invoiceDate || a.record.createdAt) || 0); });
      if (!matches.length) return description + '\nNo previous invoice rate found for this instrument or service.';
      return description + '\nPrevious invoice rates · newest first · before discount and GST\n' + matches.map(function(match) {
        const record = match.record, item = match.item;
        const date = record.invoiceDate || record.createdAt;
        return (Number.isFinite(Date.parse(date)) ? formatDateOnly(date) : 'Date unavailable') + ' | ' + record.invoiceNo + ' | ' + (record.customerName || 'Customer unavailable') + '\nRs ' + formatCurrency(Number(item.unitPrice)) + ' / ' + (item.unitType || 'Nos');
      }).join('\n\n');
    }
    function updateInvoicePriceHistory(index) {
      const description = document.getElementById('inv_desc_' + index);
      const tooltip = document.getElementById('inv_priceHistory_' + index);
      const rate = document.getElementById('inv_rate_' + index);
      const text = invoicePriceHistoryText(description ? description.value : '');
      if (tooltip) tooltip.textContent = text;
      if (rate) rate.title = text;
    }
    function invoiceDeviceOptions() {
      const catalog=(invoiceWorkspace.instruments || []).map(c=>({description:c.name,details:[c.rangeModel,c.scope].filter(Boolean).join(' · '),unitType:'Nos'}));
      const sources=invoiceDraft.sources;
      if(sources) {
        (sources.quotation.items || []).forEach(i=>catalog.push({description:i.description,details:[i.rangeModel,i.scope].filter(Boolean).join(' · '),unitType:i.unitType || 'Nos'}));
        sources.srfs.forEach(s=>normalizeDevices(s).forEach(d=>catalog.push({description:d.nomenclature,details:invoiceDetailText(d),unitType:'Nos'})));
      }
      return catalog.filter(i=>i.description);
    }
    let invoiceDeviceEditing=-1, invoiceDeviceChoices=[];
    function openInvoiceDeviceEditor(index) {
      captureInvoiceForm();invoiceDeviceEditing=index;invoiceDeviceChoices=invoiceDeviceOptions();
      const current=invoiceDraft.items[index];if(current)invoiceDeviceChoices.unshift({description:current.description,details:current.details || '',unitType:current.unitType || 'Nos'});
      const old=document.getElementById('invoiceDeviceDialog');if(old)old.remove();
      const dialog=document.createElement('dialog');dialog.id='invoiceDeviceDialog';
      dialog.innerHTML='<h3>'+(current?'Edit device / service':'Add device / service')+'</h3><label class="field">Search existing devices<input id="invoiceDeviceSearch" type="search" placeholder="Search device, range or scope" oninput="filterInvoiceDeviceChoices()"></label><label class="field">Device / service<select id="invoiceDeviceChoice" onchange="populateInvoiceDeviceChoice()"></select></label><label class="field">Device details<textarea id="invoiceDeviceDetails" rows="5"></textarea></label><p id="invoiceDeviceError" role="alert"></p><div class="formActions"><button type="button" onclick="applyInvoiceDeviceEditor()">Apply device</button><button type="button" onclick="this.closest(&quot;dialog&quot;).close()">Cancel</button></div>';
      document.body.appendChild(dialog);filterInvoiceDeviceChoices();
      if(current){document.getElementById('invoiceDeviceChoice').value='0';populateInvoiceDeviceChoice();}
      dialog.showModal();
    }
    function filterInvoiceDeviceChoices() {
      const search=invoiceText(document.getElementById('invoiceDeviceSearch').value);
      document.getElementById('invoiceDeviceChoice').innerHTML='<option value="">Select an existing device</option>'+invoiceDeviceChoices.map((d,i)=>({d,i})).filter(x=>invoiceText(x.d.description+' '+x.d.details).includes(search)).map(x=>'<option value="'+x.i+'">'+escapeHtml(x.d.description+' · '+x.d.details.slice(0,100))+'</option>').join('');
    }
    function populateInvoiceDeviceChoice() {
      const value=document.getElementById('invoiceDeviceChoice').value;
      document.getElementById('invoiceDeviceDetails').value=value===''?'':invoiceDeviceChoices[Number(value)].details;
    }
    function applyInvoiceDeviceEditor() {
      const value=document.getElementById('invoiceDeviceChoice').value;
      if(value===''){document.getElementById('invoiceDeviceError').textContent='Select an existing device from the list.';return;}
      const selected=invoiceDeviceChoices[Number(value)],old=invoiceDraft.items[invoiceDeviceEditing];
      const changed=old && (invoiceText(old.description)!==invoiceText(selected.description) || (Number(value)!==0 && old.details!==selected.details));
      const item=Object.assign({},old || {quantity:1,unitPrice:'',discountPercent:0,included:true,source:'Catalog'},selected,{details:document.getElementById('invoiceDeviceDetails').value});
      if(changed){delete item.billingLines;item.unitPrice='';item.source='Replacement — review device and rate';item.quotationQuantity=null;item.srfQuantity=null;item.deviceKey='';item.srfNo='';delete item.availableQuantity;}
      if(old)invoiceDraft.items[invoiceDeviceEditing]=item;else invoiceDraft.items.push(item);
      invoiceDraft.reviewed=false;document.getElementById('invoiceDeviceDialog').close();renderInvoiceForm();
    }
    function deleteInvoiceDevice(index) {
      captureInvoiceForm();invoiceDraft.items.splice(index,1);invoiceDraft.reviewed=false;renderInvoiceForm();
    }

    function invoiceTabDefinitions() {
      return [{id:'invoiceDetails',label:'Invoice details'},{id:'invoiceDevices',label:'Devices & totals'},{id:'invoiceReferences',label:'Source PDFs'}];
    }
    function selectInvoiceTab(id, focus) {
      invoiceDraft.activeTab=id;
      invoiceTabDefinitions().forEach(t=>{
        document.getElementById(t.id).hidden=t.id!==id;
        const button=document.getElementById('tab_'+t.id);
        button.setAttribute('aria-selected',String(t.id===id));button.tabIndex=t.id===id?0:-1;
      });
      if(focus)document.getElementById('tab_'+id).focus();
    }
    function updateInvoiceTabWarnings() {
      invoiceTabDefinitions().forEach(t=>{
        const panel=document.getElementById(t.id), badge=document.getElementById('warning_'+t.id);if(!panel || !badge)return;
        let count=Array.from(panel.querySelectorAll('input,select,textarea')).filter(el=>!el.validity.valid).length;
        if(t.id==='invoiceDevices' && !invoiceDraft.items.some(i=>i.included))count++;
        badge.textContent=count?'!':'';badge.hidden=!count;
        badge.setAttribute('aria-label',count+' field(s) need attention');
        document.getElementById('tab_'+t.id).title=count ? count+' required or invalid field(s) need attention' : 'Section complete';
      });
    }
    function setupInvoiceTabs() {
      const tabs=invoiceTabDefinitions();
      document.getElementById('invoiceTabs').innerHTML=tabs.map(t=>'<button type="button" role="tab" id="tab_'+t.id+'" aria-controls="'+t.id+'" data-panel="'+t.id+'" onclick="requestInvoiceTab(this.dataset.panel)">'+t.label+'<span id="dirty_'+t.id+'" style="color:#b45309" hidden></span><span id="warning_'+t.id+'" class="invoiceTabWarning"></span></button>').join('');
      tabs.forEach(t=>{const panel=document.getElementById(t.id);panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','tab_'+t.id);});
      tabs.forEach((tab,index)=>{
        if(tab.id==='invoiceReferences')return;
        const panel=document.getElementById(tab.id),footer=document.createElement('div');
        footer.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;border-top:1px solid #e1d9eb;margin-top:22px;padding-top:18px';
        footer.innerHTML=`<div><strong id="draftStatus_${tab.id}" role="status" style="font-size:12px">No pending tab changes</strong><div style="font-size:11px;color:#677287;margin-top:4px">Tab saves stay in this draft until you submit the invoice.</div></div><div class="formActions"><button type="button" class="secondaryButton" id="discard_${tab.id}" data-tab="${tab.id}" onclick="discardInvoiceTabDraft(this.dataset.tab)">Discard changes</button><button type="button" class="primaryButton" id="keep_${tab.id}" data-tab="${tab.id}" onclick="saveInvoiceTabDraft(this.dataset.tab)">Save tab to draft</button>${index<tabs.length-1?`<button type="button" class="secondaryButton" data-tab="${tabs[index+1].id}" onclick="requestInvoiceTab(this.dataset.tab,true)">Next: ${escapeHtml(tabs[index+1].label)} →</button>`:''}</div>`;
        panel.appendChild(footer);
      });
      document.getElementById('invoiceTabs').addEventListener('keydown',function(e){
        if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
        e.preventDefault();const current=tabs.findIndex(t=>t.id===invoiceDraft.activeTab);
        const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(current+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
        requestInvoiceTab(tabs[next].id,true);
      });
      selectInvoiceTab(tabs.some(tab=>tab.id===invoiceDraft.activeTab)?invoiceDraft.activeTab:tabs[0].id);
      updateInvoiceTabWarnings();
      const sources=invoiceDraft.sources;
      document.getElementById('invoiceReferenceButtons').innerHTML=sources ? (sources.quotations || [sources.quotation]).map((quote,index)=>'<button type="button" class="secondaryButton" onclick="openInvoiceReference('+(-index-1)+')">Quotation '+escapeHtml(quote.quotationNo)+'</button>').join('')+sources.srfs.map((r,i)=>'<button type="button" class="secondaryButton" onclick="openInvoiceReference('+i+')">SRF '+escapeHtml(r.srfNo)+'</button>').join('') : '<p>No linked quotation or SRFs for this standalone invoice.</p>';
    }
    function openInvoiceReference(index) {
      const host=document.getElementById('invoiceReferenceViewer');
      try {
        if(index<0)showQuotationPdfPreview((invoiceDraft.sources.quotations || [invoiceDraft.sources.quotation])[-index-1],'invoice',host);
        else showSrfPdfPreview(invoiceDraft.sources.srfs[index],'invoice',host);
      } catch(error) { host.textContent='Unable to preview this reference: '+error.message; }
    }

    function renderInvoiceForm() {
      const d = invoiceDraft;
      applyInvoiceDefaults(d.fields);syncInvoiceStateCode();
      d.items.forEach(applyInvoiceItemDefaults);
      d.items=consolidateInvoiceItems(d.items);
      if(!String(d.fields.terms || '').trim())d.fields.terms=INVOICE_DEFAULT_TERMS;
      syncInvoiceShipping();
      setContent(`<div class="invoiceHero"><div><span class="invoiceEyebrow">${d.sources ? 'QUOTATION & SRF BASED' : 'STANDALONE INVOICE'}</span><h2>${d.invoiceNo ? 'Edit tax invoice' : 'Tax invoice'}</h2><p>Review billing details and select the devices or services to invoice.</p></div><button type="button" class="secondaryButton" onclick="renderInvoiceList()">Back to invoices</button></div>
        <section id="invoiceOverview" class="invoiceOverview" aria-label="AI summary - Tax invoice overview" aria-live="polite"></section><form id="invoiceForm" novalidate onsubmit="event.preventDefault();saveInvoice()"><p>Fields marked <span class="requiredMark">*</span> are required. A red ! marks a tab that needs attention.</p><nav id="invoiceTabs" class="invoiceTabs" role="tablist" aria-label="Invoice sections"></nav><div class="invoiceCopyBar"><span>Invoice copy</span><label class="field"><span class="srOnly">Invoice copy</span><select id="inv_copyType">${invoiceCopyOptions.map(c=>`<option ${d.fields.copyType===c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select></label></div>
        ${d.sources ? `<div class="invoiceSourceNotice"><strong>Sources loaded</strong><span>${escapeHtml(d.quotationNo)} · ${escapeHtml(d.sources.srfs.map(s=>s.srfNo).join(', ') || 'No linked SRF')}</span><small>Differences are highlighted beside the relevant fields and devices.</small></div>` : ''}
        <section id="invoiceDetails">${invoiceSectionMarkup(d.fields,false,d.invoiceNo)}</section>
        <section id="invoiceDevices" class="invoiceSection invoiceDeviceSection"><div class="invoiceSectionHeading"><span class="invoiceSectionNumber">08</span><div><h3>Devices & services</h3><p>Select only the devices for this invoice. Unchecked devices and any remaining quantity can be billed later.</p><strong id="invoiceDeviceCount" aria-live="polite"></strong></div></div><div style="overflow:auto"><table><thead><tr><th>Bill</th><th>Description / source comparison</th><th>Instrument ID</th><th>Quotation type</th><th>HSN/SAC</th><th>Qty</th><th>Unit</th><th>Rate (Rs)</th><th>Discount</th><th>Amount (Rs)</th><th>Actions</th></tr></thead><tbody>${d.items.map((item,i)=>`<tr style="${item.source !== 'Matched' && item.source !== 'Manual' ? 'background:#fffbeb' : ''}"><td><input type="checkbox" aria-label="Include item ${i+1}" ${item.included ? 'checked' : ''} onchange="captureInvoiceForm();invoiceDraft.items[${i}].included=this.checked;renderInvoiceForm()"></td><td><textarea id="inv_desc_${i}" aria-label="Item description" ${item.included ? 'required' : ''}>${escapeHtml(item.description)}</textarea>${invoiceBadge(item.source)}${item.deviceKey ? `<div style="margin:6px 0;color:#6545a5;font-weight:600">${escapeHtml(item.srfNo)} · ${item.availableQuantity == null ? item.quantity : item.availableQuantity} available${item.details && /Serial No: (.+)/.test(item.details) ? ' · Serial: '+escapeHtml(item.details.match(/Serial No: (.+)/)[1]) : ''}</div>` : ''}${item.quotationQuantity != null ? `<div>Quotation: ${item.quotationQuantity} · SRF: ${item.srfQuantity}</div>` : ''}<details><summary>Device / service details</summary><textarea id="inv_details_${i}" aria-label="Device details" rows="5">${escapeHtml(item.details || '')}</textarea></details></td><td><input style="width:110px" id="inv_instrumentId_${i}" aria-label="Instrument ID" value="${escapeHtml(item.instrumentId || '')}" placeholder="Optional"></td><td><select id="inv_type_${i}" aria-label="Quotation type" ${item.included ? 'required' : ''}><option value="">Select type</option>${[...new Set(QUOTATION_TYPE_OPTIONS.concat(item.quotationType ? [item.quotationType] : []))].map(type=>`<option value="${escapeHtml(type)}" ${item.quotationType===type?'selected':''}>${escapeHtml(type)}</option>`).join('')}</select></td><td><input style="width:85px" id="inv_hsn_${i}" aria-label="HSN/SAC" value="${escapeHtml(item.hsnSac || '')}"></td><td><input style="width:85px" id="inv_qty_${i}" aria-label="Quantity" type="number" min="0.001" step="any"  value="${escapeHtml(String(item.quantity))}" ${item.included ? 'required' : ''}></td><td><input style="width:70px" id="inv_unit_${i}" aria-label="Unit" value="${escapeHtml(item.unitType || 'Nos')}"></td><td><span class="quotationPriceHistory" onmouseenter="updateInvoicePriceHistory(${i})"><button type="button" aria-label="Previous invoice rates for this instrument" aria-describedby="inv_priceHistory_${i}" onfocus="updateInvoicePriceHistory(${i})" onclick="updateInvoicePriceHistory(${i})">i</button><span role="tooltip" class="quotationPriceTooltip" id="inv_priceHistory_${i}">${escapeHtml(invoicePriceHistoryText(item.description))}</span></span> <input style="width:110px" id="inv_rate_${i}" aria-label="Rate" aria-describedby="inv_priceHistory_${i}" onfocus="updateInvoicePriceHistory(${i})" onmouseenter="updateInvoicePriceHistory(${i})" type="number" min="0" step="0.01" value="${escapeHtml(String(item.unitPrice))}" ${item.included ? 'required' : ''}></td><td><select id="inv_discountType_${i}" aria-label="Discount type"><option value="percent" ${item.discountType!=='amount'?'selected':''}>%</option><option value="amount" ${item.discountType==='amount'?'selected':''}>Rs (line)</option></select><input style="width:80px" id="inv_discount_${i}" aria-label="Discount value" type="number" min="0" step="0.01" value="${item.discountType==='amount'?item.discountValue || 0:item.discountPercent || 0}"></td><td id="inv_total_${i}"></td><td><button type="button" class="secondaryButton" onclick="openInvoiceDeviceEditor(${i})">✎ Edit</button><button type="button" class="secondaryButton" onclick="deleteInvoiceDevice(${i})">Delete</button></td></tr>`).join('')}</tbody></table></div>
        <button type="button" class="secondaryButton" onclick="openInvoiceDeviceEditor(-1)">＋ Add existing device / service</button><button type="button" class="secondaryButton" onclick="captureInvoiceForm();invoiceDraft.items.push({description:'',quantity:1,unitPrice:'',discountPercent:0,unitType:'Nos',included:true,source:'Manual'});renderInvoiceForm()">＋ Add manual device / service</button>
        <label class="field" style="max-width:180px;margin-top:16px">GST %<input id="inv_gst" type="number" required min="0" max="100" step="0.01" value="${d.gstPercent}"></label><p id="invoiceTotals" aria-live="polite"></p><label><input id="inv_roundOff" type="checkbox" ${d.roundOffEnabled ? "checked" : ""}> Round off to nearest rupee</label>
        ${invoiceSignatureControl(d.addSignature !== false)}
        ${d.sources ? `<label><input id="inv_reviewed" type="checkbox" required ${d.reviewed ? 'checked' : ''}> I reviewed missing items, quantities, customer details and prices, and selected the items to bill.</label>` : ''}
        </section><section id="invoiceReferences" class="invoiceSection"><div class="invoiceSectionHeading"><h3>Quotation & SRF PDFs</h3></div><p>Reference copies captured for this invoice. Opening a document keeps your invoice entries intact.</p><div id="invoiceReferenceButtons" class="invoiceReferenceButtons"></div><div id="invoiceReferenceViewer" class="invoiceReferenceViewer"><p>Select a reference document to preview it here.</p></div></section><p id="invoiceError" role="alert" style="color:#b91c1c"></p><div class="invoiceFormFooter"><span>Review the invoice before generating.</span><div class="formActions"><button type="button" class="secondaryButton" onclick="renderInvoiceList()">Cancel</button><button id="invoiceSaveButton" type="submit" class="invoiceGenerateButton">${d.invoiceNo ? 'Save changes →' : invoiceGenerateButton()}</button></div></div></form>`);
      document.getElementById('invoiceForm').addEventListener('input',updateInvoiceTotals);
      document.getElementById('invoiceForm').addEventListener('change',updateInvoiceTotals);
      setupInvoiceTabs();
      updateInvoiceTotals();
      if(!d.tabBaseline) { d.tabBaseline={}; invoiceTabDefinitions().forEach(t=>d.tabBaseline[t.id]=invoiceTabState(t.id)); }
      updateInvoiceDraftControls();
    }
    function editInvoiceStateCode() {
      captureInvoiceForm();invoiceDraft.fields.stateCodeManual=true;renderInvoiceForm();document.getElementById('inv_receiverStateCode').focus();
    }
    function editInvoiceStateName() {
      captureInvoiceForm();invoiceDraft.fields.receiverStateManual=true;renderInvoiceForm();document.getElementById('inv_receiverState').focus();
    }
    function syncInvoiceStateCode() {
      const fields=invoiceDraft.fields;
      if(!fields.stateCodeManual && fields.customerGstin){fields.receiverStateCode=String(fields.customerGstin).trim().slice(0,2);const input=document.getElementById('inv_receiverStateCode');if(input)input.value=fields.receiverStateCode;}
      const code=String(fields.receiverStateCode || '').padStart(2,'0');
      const state=(invoiceWorkspace.stateCodes || {})[code];
      if(!fields.receiverStateManual && state) {
        fields.receiverState=state;
        const input=document.getElementById('inv_receiverState');if(input)input.value=state;
      }
    }
    function captureInvoiceForm() {
      Object.keys(invoiceFieldLabels).forEach(k=>{const input=document.getElementById('inv_'+k);if(input)invoiceDraft.fields[k]=input.value.trim();});
      syncInvoiceStateCode();
      invoiceDraft.fields.copyType = document.getElementById('inv_copyType').value;
      invoiceDraft.addSignature = !!INVOICE_SIGNATURE && document.getElementById('inv_addSignature').checked;
      invoiceDraft.roundOffEnabled = document.getElementById('inv_roundOff').checked;
      invoiceDraft.gstPercent = document.getElementById('inv_gst').value;
      invoiceDraft.reviewed = !!(document.getElementById('inv_reviewed') || {}).checked;
      invoiceDraft.items.forEach(function(item,i) { ['desc','instrumentId','qty','unit','rate','discount','discountType','details','hsn','type'].forEach(function(key) { item[({desc:'description',instrumentId:'instrumentId',qty:'quantity',unit:'unitType',rate:'unitPrice',discount:'discountValue',discountType:'discountType',details:'details',hsn:'hsnSac',type:'quotationType'})[key]] = document.getElementById('inv_'+key+'_'+i).value; }); });
      invoiceDraft.items.forEach(function(item,index) {
        const gross=quotationItemGrossTotal(item);
        item.discountPercent=item.discountType==='amount' ? (gross ? Number(item.discountValue)*100/gross : 0) : Number(item.discountValue);
        document.getElementById('inv_discount_'+index).max=item.discountType==='amount'?gross:100;
        applyInvoiceItemDefaults(item);document.getElementById('inv_hsn_'+index).value=item.hsnSac || ''; });
      syncInvoiceShipping();
    }
    function updateInvoiceTotals() {
      captureInvoiceForm();
      const round = v=>Math.round(v*100)/100;
      let total = 0;
      invoiceDraft.items.forEach(function(item,i) { const gross=round(Number(item.quantity)*Number(item.unitPrice)); const amount=round(gross-quotationItemDiscountAmount(item)); if(item.included) total+=amount; document.getElementById('inv_total_'+i).textContent=item.included ? formatCurrency(amount) : 'Excluded'; });
      const includedItems=invoiceDraft.items.filter(item=>item.included);
      const deviceCount=document.getElementById('invoiceDeviceCount');
      if(deviceCount)deviceCount.textContent=includedItems.length+' item'+(includedItems.length===1?'':'s')+' / '+Number(includedItems.reduce((sum,item)=>sum+Number(item.quantity || 0),0).toFixed(2))+' total qty';
      total=round(total); const gst=round(total*Number(invoiceDraft.gstPercent)/100);
      document.getElementById('invoiceTotals').textContent='Taxable: Rs '+formatCurrency(total)+' · GST: Rs '+formatCurrency(gst)+' · Total: Rs '+formatCurrency(round(total+gst))+' · Round off: Rs '+formatCurrency(invoiceDraft.roundOffEnabled ? round(Math.round(total+gst)-round(total+gst)):0)+' · Payable: Rs '+formatCurrency(invoiceDraft.roundOffEnabled?Math.round(total+gst):round(total+gst));
      renderInvoiceOverview();
      updateInvoiceTabWarnings();
      updateInvoiceDraftControls();
    }
    function saveInvoice() {
      const form=document.getElementById('invoiceForm');
      const invalid=Array.from(form.elements).find(el=>el.validity && !el.validity.valid);
      if(invalid) { const panel=invalid.closest('[role="tabpanel"]'); if(panel)selectInvoiceTab(panel.id); invalid.reportValidity(); invalid.focus(); return; }
      captureInvoiceForm();
      const payload = Object.assign({},invoiceDraft,{items:consolidateInvoiceItems(invoiceDraft.items.filter(i=>i.included))}); delete payload.sources; delete payload.tabBaseline; delete payload.partyEditing;
      if (!payload.items.length) { document.getElementById('invoiceError').textContent='Include at least one item.'; return; }
      const button=document.getElementById('invoiceSaveButton'); button.disabled=true; button.textContent='Saving invoice…';
      const fail=message=>{button.disabled=false;button.innerHTML=invoiceDraft.invoiceNo ? 'Save changes →' : invoiceGenerateButton();document.getElementById('invoiceError').textContent=message;};
      portalRpc.withSuccessHandler(function(r) { if(!r || !r.success) return fail(r && r.message || 'Unable to save invoice.'); invoiceWorkspace.records=invoiceWorkspace.records.filter(i=>i.invoiceNo!==r.record.invoiceNo); invoiceWorkspace.records.unshift(r.record); (invoiceWorkspace.srfs || []).forEach(s=>{if((r.record.srfNos || []).includes(s.srfNo))s.invoiceNo=r.record.invoiceNo;}); invoiceSignatureChoices.delete(r.record.invoiceNo); invoiceDraft=null; loadDashboardMetrics(); previewInvoicePdf(0); }).withFailureHandler(e=>fail(e.message || 'Unable to contact server. Retry to recover the same invoice.')).createInvoice(payload,getSessionToken());
    }
    function editInvoice(index) {
      const r=invoiceWorkspace.records[index];
      if (!r || r.legacy || r.archivedAt) return;
      if (!invoiceWorkspace.customers) {
        const number=r.invoiceNo; showLoading('Loading invoice', 'Loading customer and invoice details.');
        portalRpc.withSuccessHandler(function(response) {
          if(!response?.success) return showError('Invoice unavailable',response?.message || 'Unable to load invoice.','loadInvoices()');
          invoiceWorkspace=response; const refreshed=response.records.findIndex(item=>item.invoiceNo===number);
          if(refreshed<0) return showError('Invoice unavailable','The invoice no longer exists.','loadInvoices()');
          editInvoice(refreshed);
        }).withFailureHandler(function(){showError('Invoice unavailable','Unable to contact the server.','loadInvoices()');}).getInvoiceWorkspace(getSessionToken());
        return;
      }
      invoiceDraft=JSON.parse(JSON.stringify(r));
      invoiceDraft.items.forEach(i=>{i.included=true;});
      invoiceDraft.fields=Object.assign({invoiceDate:String(r.invoiceDate).slice(0,10),copyType:invoiceCopyOptions[0],taxType:'CGST + SGST'},r.fields || {});
      invoiceDraft.revision=r.revision || 1;
      invoiceDraft.requestId='invoice-edit-'+Date.now()+'-'+Math.random().toString(36).slice(2);
      invoiceDraft.reviewed=false;
      fillInvoiceCustomerGaps();
      refreshInvoiceComparisonLabels();
      renderInvoiceForm();
    }
    function viewInvoice(index) {
      const r=invoiceWorkspace.records[index];
      setContent(`<div class="formActions"><h2 style="flex:1">Tax invoice ${escapeHtml(r.invoiceNo)}</h2>${r.legacy || r.archivedAt ? '' : `<button class="secondaryButton" onclick="editInvoice(${index})">Edit invoice</button><button class="invoiceGenerateButton" onclick="previewInvoicePdf(${index})">Preview / download PDF</button>`}<button class="secondaryButton" onclick="renderInvoiceList()">Back to invoices</button></div>${r.archivedAt?`<div class="invoiceSourceNotice"><strong>Archived / deleted · Read-only</strong><span>${escapeHtml(r.archivedBy || '')} · ${escapeHtml(new Date(r.archivedAt).toLocaleString())}</span><p>${escapeHtml(r.archiveReason || 'No reason provided.')}</p></div>`:''}<p>${escapeHtml((r.fields || {}).copyType || invoiceCopyOptions[0])}</p><p>Invoice date ${escapeHtml(String(r.invoiceDate).slice(0,10))} · ${escapeHtml(r.quotationNo || 'Standalone')} · ${escapeHtml((r.srfNos || []).join(', '))}</p>${r.legacy ? '<p>This is an existing invoice without saved line details.</p>' : invoiceSectionMarkup(Object.assign({invoiceDate:String(r.invoiceDate).slice(0,10),srfReferenceNo:(r.srfNos || []).join(', '),quotationReferenceNo:r.quotationNo},r.fields || {}),true,r.invoiceNo)}<div style="overflow:auto"><table><thead><tr><th>Device / service</th><th>Qty</th><th>Unit</th><th>Rate</th><th>Discount</th><th>Amount</th></tr></thead><tbody>${(r.items || []).map(i=>`<tr><td>${escapeHtml(i.description)}${i.quotationType?'<div>'+escapeHtml(i.quotationType)+'</div>':''}<details><summary>Details</summary><pre style="white-space:pre-wrap">${escapeHtml(i.details || '')}</pre></details></td><td>${i.quantity}</td><td>${escapeHtml(i.unitType)}</td><td>${formatCurrency(i.unitPrice)}</td><td>${i.discountPercent}</td><td>${formatCurrency(i.total)}</td></tr>`).join('')}</tbody></table></div><p>Taxable: Rs ${formatCurrency(r.taxableTotal || 0)} · GST (${r.gstPercent || 0}%): Rs ${formatCurrency(r.gstAmount || 0)}</p><h3>Total: Rs ${formatCurrency(r.grandTotal)}</h3>`);
    }

    let invoicePdfUrl = '';
    function invoiceAmountWords(amount) {
      const ones=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
      const tens=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
      function words(n) {
        if(n<20)return ones[n]; if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+ones[n%10]:'');
        for(const [unit,label] of [[10000000,'Crore'],[100000,'Lakh'],[1000,'Thousand'],[100,'Hundred']]) if(n>=unit)return words(Math.floor(n/unit))+' '+label+(n%unit?' '+words(n%unit):'');
        return '';
      }
      const paise=Math.round(Number(amount)*100), rupees=Math.floor(paise/100);
      return 'Rupees '+(words(rupees)||'Zero')+(paise%100?' and '+words(paise%100)+' Paise':'')+' Only';
    }
    function invoicePaymentUri(record) {
      const total=Number(record.grandTotal);
      if(!Number.isFinite(total) || total<=0)throw new Error('A positive invoice total is required for the payment QR.');
      const params={pa:'9739040484@kotak',pn:'BLR TECHNO SOLUTIONS (OPC) PRIVATE LIMITED',cu:'INR',am:total.toFixed(2),tn:'Invoice '+String(record.invoiceNo || '')};
      return 'upi:'+'/'+'/pay?'+Object.keys(params).map(key=>key+'='+encodeURIComponent(params[key])).join('&');
    }
    function invoicePaymentQr(record) {
      const qr=qrcode(0,'M');qr.addData(invoicePaymentUri(record));qr.make();
      const count=qr.getModuleCount(), quiet=4, scale=8;
      const canvas=document.createElement('canvas');canvas.width=canvas.height=(count+quiet*2)*scale;
      const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';
      for(let row=0;row<count;row++)for(let col=0;col<count;col++)if(qr.isDark(row,col))ctx.fillRect((col+quiet)*scale,(row+quiet)*scale,scale,scale);
      return canvas.toDataURL('image/png');
    }
    const invoiceSignatureChoices = new Map();
    function invoiceSignatureEnabled(record) {
      return !!INVOICE_SIGNATURE && (invoiceSignatureChoices.has(record.invoiceNo)
        ? invoiceSignatureChoices.get(record.invoiceNo) : record.addSignature !== false);
    }
    function invoiceSignatureControl(checked, index) {
      const signature = INVOICE_SIGNATURE;
      const previewMode = Number.isInteger(index);
      const id = previewMode ? 'invoicePdfSignature' : 'inv_addSignature';
      const action = previewMode ? `invoiceSignatureChoices.set(invoiceWorkspace.records[${index}].invoiceNo,this.checked);previewInvoicePdf(${index})` : "document.getElementById('invoiceSignatureSample').hidden=!this.checked";
      return `<section style="margin:16px 0;padding:14px;border:1px solid #dedbe8;border-radius:10px;${signature?'':'opacity:.5'}"><label style="display:flex;align-items:center;gap:8px"><input id="${id}" type="checkbox" ${signature && checked?'checked':''} ${signature?'':'disabled'} onchange="${action}"> Add signature${signature?' · '+escapeHtml(signature.name):''}</label>${signature?`<div id="invoiceSignatureSample" ${checked?'':'hidden'} style="margin-top:10px"><svg role="img" aria-label="${escapeHtml(signature.name)} signature preview" viewBox="${signature.inkBounds.join(' ')}" width="160" height="76" style="display:block;background:white;overflow:hidden"><image href="${signature.dataUrl}" width="${signature.width}" height="${signature.height}" /></svg><small>The selected signature will appear in the invoice PDF.</small></div>`:'<small>No signature is available for this account.</small>'}</section>`;
    }
    function drawInvoiceSignature(doc, x, y, width, height) {
      if (!INVOICE_SIGNATURE) return;
      const signature = INVOICE_SIGNATURE;
      const [left, top, inkWidth, inkHeight] = signature.inkBounds;
      const scale = Math.min(width / inkWidth, height / inkHeight);
      const inkX = x + (width - inkWidth * scale) / 2;
      const inkY = y + (height - inkHeight * scale) / 2;
      // Clip the original page margins; keep the original ink, color and proportions.
      doc.saveGraphicsState();
      doc.rect(x, y, width, height, null);
      doc.clip();
      doc.discardPath();
      doc.addImage(signature.dataUrl, 'JPEG', inkX - left * scale, inkY - top * scale,
        signature.width * scale, signature.height * scale);
      doc.restoreGraphicsState();
    }
    function createInvoicePdfDocument(record) {
      if(!window.jspdf || !window.jspdf.jsPDF)throw Error('PDF generator unavailable. Refresh the page and try again.');
      const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
      if(typeof doc.autoTable!=='function')throw Error('PDF table generator unavailable. Refresh the page and try again.');
      const pdfItems=consolidateInvoiceItems(record.items || []);
      const f=record.fields || {}, navy=[32,29,75], pink=[171,38,106], border=[105,110,122];
      // Helvetica supports the micro sign, but Greek mu makes jsPDF encode the whole line incorrectly.
      const val=v=>String(v == null || v==='' ? '--' : v).replace(/₹/g,'Rs ').replace(/[–—]/g,'-').replace(/·/g,' / ').replace(/μ/g,'µ');
      const money=n=>Number(n || 0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
      const date=v=>/^\d{4}-\d{2}-\d{2}/.test(v || '') ? v.slice(0,10).split('-').reverse().join('-') : val(v);
      let y=10;
      function table(body, widths, options) {
        const config=Object.assign({startY:y,margin:{left:10,right:10,top:25,bottom:15},theme:'grid',body:body,styles:{font:'helvetica',fontSize:7.5,textColor:[32,34,48],lineColor:border,lineWidth:.25,cellPadding:2,overflow:'linebreak'},columnStyles:Object.fromEntries(widths.map((w,i)=>[i,{cellWidth:w}])),pageBreak:'auto',rowPageBreak:'avoid'},options || {});
        config.styles=Object.assign({},config.styles,{font:'helvetica',textColor:[20,24,32],lineColor:border,lineWidth:.25});
        doc.autoTable(config);doc.setDrawColor(...border);doc.setLineWidth(.25);
        y=doc.lastAutoTable.finalY;
      }
      doc.setDrawColor(...border);doc.setLineWidth(.25);
      if(LOGO_URL && /^data:image\/(png|jpeg|jpg);base64,/.test(LOGO_URL)) doc.addImage(LOGO_URL, /^data:image\/png/.test(LOGO_URL)?'PNG':'JPEG',15,13,21,20);
      doc.setTextColor(...navy);doc.setFont('helvetica','bold');doc.setFontSize(13);
      doc.text('BLR TECHNO SOLUTIONS (OPC) PVT LTD',118,17,{align:'center'});
      doc.setTextColor(...pink);doc.setFontSize(9);doc.text('A NABL Accredited Calibration Laboratory',118,22,{align:'center'});
      doc.setTextColor(20,24,32);doc.setFont('helvetica','normal');doc.setFontSize(7);
      const addressLines=doc.splitTextToSize(val(COMPANY_INFO.address || 'No.16, Vinayaka Nilaya, 2nd main, Chandra Layout, Vijaya Nagar, Bangalore-560040.').replace(/\s*\n\s*/g,' ').trim(),145);
      doc.text(addressLines,118,27,{align:'center',lineHeightFactor:1.15});
      const contactY=27+(addressLines.length-1)*7*0.352778*1.15+3.5;
      doc.setFontSize(6.5);doc.text('PAN: AALCB8812H     GSTIN: 29AALCB8812H1ZC     Telephone: 9739040484 / 8904522123',118,contactY,{align:'center'});
      doc.text('Email: blrcalibration@gmail.com',118,contactY+3.3,{align:'center'});y=Math.max(37,contactY+6.3);
      doc.rect(10,10,190,y-10);
      table([[{content:'TAX INVOICE',styles:{fontSize:17,fontStyle:'bold',halign:'center',valign:'middle',textColor:navy}},invoiceCopyOptions.map(c=>(c===(f.copyType || invoiceCopyOptions[0])?'[X] ':'[ ] ')+c).join('\n')]], [126,64],{styles:{fontSize:6.8,cellPadding:2,lineColor:border,lineWidth:.3,textColor:navy}});
      table([['Invoice No.: '+record.invoiceNo,'Transportation Mode: '+val(f.transportationMode)],['Invoice Date: '+date(record.invoiceDate),'Vehicle Number: '+val(f.vehicleNumber)]],[95,95]);
      table([['MSME: '+val(f.msme),'LUT ARN: '+val(f.lutArn)+' / '+date(f.lutDate)]],[95,95],{styles:{fontSize:6.8,cellPadding:1.6,lineColor:border,lineWidth:.25}});
      const receiver=['DETAILS OF RECEIVER | BILLED TO:','Name: '+val(f.customerName),'Address: '+val(f.customerBillingAddress)].join('\n');
      const consignee=['DETAILS OF CONSIGNEE | SHIPPED TO:','Name: '+val(f.consigneeName),'Address: '+val(f.consigneeAddress)].join('\n');
      const receiverInfo=['GSTIN: '+val(f.customerGstin),'P.O Ref No.: '+val(f.poReferenceNo),'State: '+val(f.receiverState)+'    State Code: '+val(f.receiverStateCode)].join('\n');
      const consigneeInfo=['Contact: '+val(f.consigneeContact),'Email: '+val(f.consigneeEmail)].join('\n');
      table([[receiver,consignee],[receiverInfo,consigneeInfo]],[95,95],{styles:{fontSize:7.5,cellPadding:2.5}});
      table([['DC NO.: '+val(f.dcReferenceNo),'SRF NO.: '+val(f.srfReferenceNo || (record.srfNos || []).join(', ')),'QUOTATION NO.: '+val(f.quotationReferenceNo || record.quotationNo)]],[63,63,64],{styles:{fontSize:7,cellPadding:2,lineColor:border,lineWidth:.3}});
      const lines=pdfItems.map((item,i)=>[String(i+1),val(invoicePdfDescription(item)),val(item.hsnSac),val(item.unitType),String(item.quantity),money(item.unitPrice),money(Math.round(item.quantity*item.unitPrice*100)/100),money(item.discountAmount == null ? item.quantity*item.unitPrice*(item.discountPercent || 0)/100 : item.discountAmount),money(item.total)]);
      const hasDiscount=pdfItems.some(item=>Number(item.discountPercent || 0)>0 || Number(item.discountAmount || 0)>0);
      const itemHeaders=['Sl\nNo.','Description of Goods / Services','HSN/SAC','UOM','Qty','Rate\n(Rs)','Amount\n(Rs)','Discount\n(Rs)','Taxable\nValue (Rs)'];
      const itemColumns={0:{cellWidth:9,halign:'center'},1:{cellWidth:65},2:{cellWidth:17,halign:'center'},3:{cellWidth:11,halign:'center'},4:{cellWidth:10,halign:'right'},5:{cellWidth:19,halign:'right'},6:{cellWidth:20,halign:'right'},7:{cellWidth:18,halign:'right'},8:{cellWidth:21,halign:'right',fontStyle:'bold'}};
      if(!hasDiscount){itemHeaders.splice(7,1);lines.forEach(line=>line.splice(7,1));itemColumns[1].cellWidth+=18;itemColumns[7]=itemColumns[8];delete itemColumns[8];}
      doc.autoTable({startY:y,margin:{left:10,right:10,top:25,bottom:17},head:[itemHeaders],body:lines,theme:'grid',styles:{font:'helvetica',fontSize:7.5,textColor:[20,24,32],cellPadding:1.7,lineColor:border,lineWidth:.25,overflow:'linebreak'},headStyles:{fillColor:navy,textColor:255,fontStyle:'bold',fontSize:7},columnStyles:itemColumns,rowPageBreak:'avoid',didDrawPage:()=>{if(doc.internal.getNumberOfPages()>1){doc.setTextColor(...navy);doc.setFontSize(10);doc.setFont('helvetica','bold');doc.text('TAX INVOICE | '+record.invoiceNo+' (continued)',10,16);}}});
      y=doc.lastAutoTable.finalY;doc.setDrawColor(...border);doc.setLineWidth(.25);
      const terms=INVOICE_DEFAULT_TERMS;
      doc.setFont('helvetica','normal');doc.setFontSize(7);
      const termLines=terms ? doc.splitTextToSize(terms,90) : ['--'];
      // Totals and payment panel stay together. Long terms continue below on additional pages.
      if(y>184){doc.addPage();y=25;doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text('TAX INVOICE | '+record.invoiceNo+' - totals',10,16);}else{
        doc.setDrawColor(...border);doc.rect(10,y,190,184-y);y=184;
      }
      const tax=Number(record.gstAmount || 0), integrated=f.taxType==='IGST';
      const cgst=Math.round(tax/2*100)/100, sgst=Math.round((tax-cgst)*100)/100;
      const totalRows=[['Total Amount Before Tax',money(record.taxableTotal)],['Add: CGST @ '+(Number(record.gstPercent || 0)/2)+'%',integrated?'--':money(cgst)],['Add: SGST @ '+(Number(record.gstPercent || 0)/2)+'%',integrated?'--':money(sgst)],['Add: IGST @ '+Number(record.gstPercent || 0)+'%',integrated?money(tax):'--'],['Tax Amount: GST',money(tax)],...(record.roundOffEnabled ? [['Round off',money(record.roundOff)]] : []),['TOTAL AMOUNT AFTER TAX','Rs '+money(record.grandTotal)]];
      const words=invoiceAmountWords(record.grandTotal).toUpperCase();
      const summaryY=y;
      table(totalRows,[61,29],{margin:{left:110,right:10,top:25,bottom:15},tableWidth:90,styles:{fontSize:7,cellPadding:1.5,lineColor:border,lineWidth:.25},didParseCell:data=>{if(data.row.index===totalRows.length-1){data.cell.styles.fillColor=navy;data.cell.styles.textColor=255;data.cell.styles.fontStyle='bold';}if(data.column.index===1)data.cell.styles.halign='right';}});
      const summaryBottom=y;doc.setDrawColor(...border);doc.setLineWidth(.25);doc.rect(10,summaryY,100,summaryBottom-summaryY);doc.setFont('helvetica','bold');doc.setFontSize(7);
      const wordLines=doc.splitTextToSize('AMOUNT IN WORDS: '+words,94);
      const acknowledgementY=summaryY+Math.max(13,wordLines.length*3.1+5);
      doc.setFillColor(...navy);doc.rect(10,summaryY,100,acknowledgementY-summaryY,'FD');doc.setTextColor(255);doc.text(wordLines,13,summaryY+5);
      doc.setTextColor(20,24,32);doc.setFontSize(7.5);
      doc.line(10,acknowledgementY,110,acknowledgementY);doc.text('Received by / Acknowledged by',13,acknowledgementY+5);
      doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.text('Customer signature / seal / date',13,summaryBottom-3);
      const bank=['BANK / PAYMENT DETAILS','Beneficiary: BLR TECHNO SOLUTIONS (OPC) PVT LTD','Account No.: 9739040484','Bank: Kotak Mahindra Bank | Chandra Layout','IFSC: KKBK0008164','UPI ID: 9739040484@kotak','', 'TERMS AND CONDITIONS'].concat(termLines.length<=12 ? termLines : ['See terms on the following page.']).join('\n');
      const paymentY=y;
      table([[bank,'','FOR BLR TECHNO SOLUTIONS\n(OPC) PVT LTD']],[95,48,47],{styles:{fontSize:6.5,cellPadding:2.5,lineColor:border,lineWidth:.3,minCellHeight:48},columnStyles:{0:{cellWidth:95},1:{cellWidth:48},2:{cellWidth:47,halign:'center'}}});
      if (invoiceSignatureEnabled(record)) drawInvoiceSignature(doc, 160.5, paymentY + 9, 32, 14);
      doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.setTextColor(20,24,32);
      doc.text('Authorized Signatory',176.5,paymentY+29,{align:'center'});
      doc.setFontSize(7);doc.setFont('helvetica','bold');doc.setTextColor(...navy);doc.text('PAY Rs '+money(record.grandTotal),129,paymentY+5,{align:'center'});if(Number(record.grandTotal)>0)doc.addImage(invoicePaymentQr(record),'PNG',114,paymentY+7,30,30);
      if(termLines.length>12){doc.addPage();y=25;table([['TERMS AND CONDITIONS'],[val(terms)]],[190]);}
      const pages=doc.internal.getNumberOfPages();
      for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(7);doc.setTextColor(65,70,80);doc.text('[E&OE]',10,291);doc.text('Page '+i+' of '+pages,200,291,{align:'right'});}
      return doc;
    }
    function invoicePdfDescription(item) {
      const type=String(item.quotationType || '').trim(),description=String(item.description || '').trim();
      const instrumentId=String(item.instrumentId || '').trim();
      const device=description+(instrumentId?' ('+instrumentId+')':'');
      if(!type)return device;
      const prefix=(type==='Sales'?'Sale':type)+' of ';
      return description.toLowerCase().startsWith(prefix.toLowerCase())?device:prefix+device;
    }
    let invoicePdfRendererPromise = null;
    function loadInvoicePdfRenderer() {
      if (invoicePdfRendererPromise) return invoicePdfRendererPromise;
      invoicePdfRendererPromise = import('/vendor/pdf.min.mjs').then(renderer => {
        renderer.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.mjs';
        return renderer;
      }).catch(error => {
        invoicePdfRendererPromise = null;
        throw error;
      });
      return invoicePdfRendererPromise;
    }
    async function previewInvoicePdf(index) {
      let pdf;
      try {
        const record=invoiceWorkspace.records[index], doc=createInvoicePdfDocument(record);
        setContent(`<div class="invoiceHero"><div><span class="invoiceEyebrow">A4 · TAX INVOICE</span><h2>PDF preview</h2><p>${escapeHtml(record.invoiceNo)} · ${doc.internal.getNumberOfPages()} page(s)</p></div><div class="invoiceHeroActions"><button class="invoiceGenerateButton" onclick="downloadInvoicePdf(${index})">Download PDF ↓</button><button class="secondaryButton" onclick="renderInvoiceList()">Back to invoices</button></div></div>${invoiceSignatureControl(invoiceSignatureEnabled(record),index)}<div id="invoicePdfPages" style="padding:16px;background:#e9edf5;border-radius:12px;overflow:auto;max-height:80vh"><p role="status">Preparing invoice preview…</p></div>`);
        const host=document.getElementById('invoicePdfPages');
        const renderer=await loadInvoicePdfRenderer();
        if(!host.isConnected)return;
        pdf=await renderer.getDocument({data:new Uint8Array(doc.output('arraybuffer')),isEvalSupported:false}).promise;
        if(!host.isConnected)return;
        host.innerHTML='';
        for(let pageNo=1;pageNo<=pdf.numPages;pageNo++) {
          if(!host.isConnected)return;
          const page=await pdf.getPage(pageNo), viewport=page.getViewport({scale:1.7});
          const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
          canvas.style.cssText='display:block;width:100%;max-width:850px;height:auto;margin:0 auto 18px;background:white;box-shadow:0 3px 12px #17255422';
          canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Invoice '+record.invoiceNo+', page '+pageNo+' of '+pdf.numPages);
          host.appendChild(canvas);await page.render({canvasContext:canvas.getContext('2d'),viewport:viewport}).promise;page.cleanup();
        }
      } catch(e) {
        const host=document.getElementById('invoicePdfPages');
        if(host)host.textContent=e.message || 'Unable to display preview. Use Download PDF.';
        else alert(e.message || 'Unable to prepare invoice PDF.');
      } finally {if(pdf)await pdf.destroy();}
    }
    function downloadInvoicePdf(index) {
      try {const r=invoiceWorkspace.records[index];createInvoicePdfDocument(r).save(invoicePdfFileName(r));}catch(e){alert(e.message || 'Unable to download invoice PDF.');}
    }

    const reportMasterLists = {
      standard: {title:'Standard Instrument Used', fields:['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity','Code ID','Dev-Cat','Expanded standard uncertainty (k=2)','Standard accuracy (absolute)','Accreditation scope (absolute)','Uncertainty unit']},
      duc: {title:'Device Under Calibration (DUC)', fields:['Nomenclature','Calibration WI no','Code','Method Used','Standard Temp','Standard Humidity']},
      resolution: {title:'Resolution Units', fields:['UNIT','Decimal point']}
    };
    let reportMasterKind='standard', reportMasterRecords=[], reportMasterFilter='', reportMasterPage=1, reportMasterUnits=[];
    function reportMasterLabel(field,index){return reportMasterKind==='standard'?({8:'Uncertainty of Std (expanded, k=2)',9:'Accuracy of Standard (absolute)',10:'Scope of Accreditation (absolute)',11:'Unit'})[index] || field:field;}
    function loadReportMasterData(kind) {
      reportMasterKind=reportMasterLists[kind] ? kind : 'standard'; reportMasterFilter=''; reportMasterPage=1;
      showLoading('Loading report master data','Please wait while records are refreshed.');
      portalRpc.withSuccessHandler(function(result) {
        if(!result?.success) return showError('Report data unavailable',result?.message || 'Unable to load records.',"loadReportMasterData() ");
        reportMasterRecords=result.records || []; reportMasterUnits=result.units || []; renderReportMasterData();
      }).withFailureHandler(function(){showError('Report data unavailable','Unable to contact the server.',"loadReportMasterData() ");}).getReportMasterData(reportMasterKind,getSessionToken());
    }
    function renderReportMasterData() {
      const definition=reportMasterLists[reportMasterKind];
      const filtered=reportMasterRecords.filter(record=>record.values.some(value=>String(value).toLowerCase().includes(reportMasterFilter)));
      const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE)); reportMasterPage=Math.min(reportMasterPage,pages);
      const entries=filtered.slice((reportMasterPage-1)*PAGE_SIZE,reportMasterPage*PAGE_SIZE);
      const columns=reportMasterKind==='standard'?[0,1,2,8,9,10,11,3,4,5,6,7]:definition.fields.map((_,i)=>i);
      setContent(`<div class="moduleHeader"><div><h2>Reports</h2><p>Maintain the master data for report generation.</p></div><button class="primaryButton" type="button" disabled title="Report generation is coming later">Generate report</button></div>
        <div class="formActions"><button type="button" class="secondaryButton" onclick="loadReportRawWorkspace()">SRF raw data</button>${Object.entries(reportMasterLists).map(([key,list])=>`<button type="button" class="${key===reportMasterKind?'primaryButton':'secondaryButton'}" ${key===reportMasterKind?'aria-current="page"':''} onclick="loadReportMasterData('${key}')">${escapeHtml(list.title)}</button>`).join('')}<button type="button" class="secondaryButton" onclick="loadUncertaintyMasters()">Uncertainty master</button></div>
        ${reportMasterKind==='standard'?'<p class="reportCalcNote">Use the pencil to enter the standard uncertainty, accuracy, accreditation scope and unit used in uncertainty calculations.</p>':''}<div class="formActions"><label class="field">Search<input id="reportMasterSearch" type="search" value="${escapeHtml(reportMasterFilter)}" onkeydown="if(event.key==='Enter'){event.preventDefault();filterReportMasterData()}"></label><button type="button" class="secondaryButton" onclick="filterReportMasterData()">Search</button><button type="button" class="primaryButton" onclick="editReportMasterData(0)">Add record</button></div>
        <div class="tableWrap reportMasterTable"><table><thead><tr>${columns.map(i=>`<th>${escapeHtml(reportMasterLabel(definition.fields[i],i))}</th>`).join('')}<th>Action</th></tr></thead><tbody>${entries.map(record=>`<tr>${columns.map(i=>`<td>${escapeHtml((reportMasterKind==='standard' && i===5?reportValidityDisplay(record.values[i]):record.values[i]) || '—')}</td>`).join('')}<td><button class="quotationIconButton" type="button" title="Edit record" aria-label="Edit record" onclick="editReportMasterData(${record.id})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button></td></tr>`).join('') || `<tr><td colspan="${definition.fields.length+1}">No matching records.</td></tr>`}</tbody></table></div>
        <div class="formActions"><span>${filtered.length} record(s) · Page ${reportMasterPage} of ${pages}</span><button class="secondaryButton compactButton" type="button" ${reportMasterPage===1?'disabled':''} onclick="changeReportMasterPage(-1)">Previous</button><button class="secondaryButton compactButton" type="button" ${reportMasterPage===pages?'disabled':''} onclick="changeReportMasterPage(1)">Next</button></div>`);
    }
    function filterReportMasterData(){reportMasterFilter=document.getElementById('reportMasterSearch').value.trim().toLowerCase();reportMasterPage=1;renderReportMasterData();}
    function changeReportMasterPage(delta){reportMasterPage+=delta;renderReportMasterData();}
    function editReportMasterData(id) {
      const definition=reportMasterLists[reportMasterKind], record=reportMasterRecords.find(entry=>entry.id===id);
      if(id && !record) return;
      const control=index=>{const field=definition.fields[index],validity=reportMasterKind==='standard' && index===5,value=validity?reportValidityDisplay(record?.values[index]):record?.values[index] || '';return `<label class="field">${escapeHtml(reportMasterLabel(field,index))}${validity?' (DD/MM/YYYY)':''}${index===0?' *':''}${reportMasterKind==='standard' && index===11?`<select id="reportMasterField_${index}"><option value="">Select unit</option>${reportMasterUnits.map(unit=>`<option value="${escapeHtml(unit)}" ${unit===record?.values[index]?'selected':''}>${escapeHtml(unit)}</option>`).join('')}</select>`:`<input id="reportMasterField_${index}" ${validity?'inputmode="numeric" placeholder="DD/MM/YYYY"':reportMasterKind==='standard' && index>=8?'type="number" min="0" step="any"':'maxlength="1000"'} ${index===0?'required':''} value="${escapeHtml(value)}">`}</label>`;};
      const inputs=reportMasterKind==='standard'?`<section class="reportMasterSource"><h3>Uncertainty calculation values</h3><p>Enter standard uncertainty at k=2, accuracy and accreditation scope as absolute values in the selected unit. These values load into uncertainty for this instrument.</p><div class="formGrid">${[8,9,10,11].map(control).join('')}</div></section><h3>Instrument details</h3><div class="formGrid">${[0,1,2,3,4,5,6,7].map(control).join('')}</div>`:`<div class="formGrid">${definition.fields.map((_,index)=>control(index)).join('')}</div>`;
      setContent(`<div class="moduleHeader"><div><h2>${id?'Edit':'Add'} ${escapeHtml(definition.title)}</h2><p>Enter the master data for this record.</p></div></div><form id="reportMasterForm" onsubmit="saveReportMasterForm(event,${id})">${inputs}<p id="reportMasterMessage" role="alert"></p><div class="formActions"><button class="primaryButton" type="submit">Save</button><button class="secondaryButton" type="button" onclick="renderReportMasterData()">Cancel</button></div></form>`);
      document.getElementById('reportMasterField_0').focus();
    }
    async function saveReportMasterForm(event,id) {
      event.preventDefault(); const form=event.currentTarget, definition=reportMasterLists[reportMasterKind], record=reportMasterRecords.find(entry=>entry.id===id);
      const payload={id,revision:record?.revision,values:definition.fields.map((_,index)=>document.getElementById('reportMasterField_'+index).value)};
      const button=form.querySelector('button[type="submit"]');button.disabled=true;
      const confirmed=await confirmAction({title:id?'Save changes?':'Create record?',message:'The '+definition.title+' master data will be updated.',confirmLabel:id?'Save changes':'Create record'});
      if(!confirmed){button.disabled=false;return;}
      portalRpc.withSuccessHandler(function(result){if(!result?.success){button.disabled=false;document.getElementById('reportMasterMessage').textContent=result?.message || 'Unable to save.';return;}reportMasterRecords=result.records || [];renderReportMasterData();})
        .withFailureHandler(function(){button.disabled=false;document.getElementById('reportMasterMessage').textContent='Unable to contact the server.';}).saveReportMasterData(reportMasterKind,payload,getSessionToken());
    }

    let uncertaintyMasters=[], uncertaintyMasterUnits=[], uncertaintyMasterResolutions=[], uncertaintyMasterDevices=[], uncertaintyMasterDraft=null;
    const uncertaintyMasterInputs=[['pi','DUC reading Pi'],['m1','T1'],['m2','T2'],['m3','T3'],['resolution','DUC resolution'],['standardUncertainty','Uncertainty of standard'],['standardCoverage','Standard factor'],['standardAccuracy','Accuracy of standard'],['accuracyDivisor','Accuracy divisor'],['resolutionDivisor','Resolution divisor'],['repeatDivisor','Repeat divisor'],['hysteresisDivisor','Hysteresis divisor'],['coverage','Coverage factor'],['scope','Accreditation scope'],['repeatOverride','Repeatability override'],['hysteresisOverride','Hysteresis override']];
    const uncertaintyMasterOutputs=[['meanDuc','Mean DUC'],['mean','Mean standard'],['deviation','Deviation'],['residual','Xi − Xa'],['stdev','Std dev'],['count','n'],['typeA','Type A'],['repeat','Repeatability'],['hysteresis','Hysteresis'],['u1','U1'],['u2','U2'],['u3','U3'],['u4','U4'],['u5','U5'],['degrees','Degrees'],['combined','Uc'],['effective','Effective degrees'],['expanded','Expanded'],['reported','Reported']];
    function loadUncertaintyMasters(){
      showLoading('Loading uncertainty master','Please wait while records are refreshed.');
      portalRpc.withSuccessHandler(function(result){if(!result?.success)return showError('Uncertainty master unavailable',result?.message || 'Unable to load records.','loadUncertaintyMasters()');uncertaintyMasters=result.records || [];uncertaintyMasterUnits=result.units || [];uncertaintyMasterResolutions=result.resolutions || [];uncertaintyMasterDevices=result.devices || [];renderUncertaintyMasters();}).withFailureHandler(function(){showError('Uncertainty master unavailable','Unable to contact the server.','loadUncertaintyMasters()');}).getReportUncertaintyMasters(getSessionToken());
    }
    function renderUncertaintyMasters(){
      setContent(`<div class="moduleHeader"><div><h2>Reports</h2><p>Maintain reusable uncertainty inputs by device and reading.</p></div></div><div class="formActions"><button type="button" class="secondaryButton" onclick="loadReportRawWorkspace()">SRF raw data</button>${Object.entries(reportMasterLists).map(([key,list])=>`<button type="button" class="secondaryButton" onclick="loadReportMasterData('${key}')">${escapeHtml(list.title)}</button>`).join('')}<button type="button" class="primaryButton" aria-current="page">Uncertainty master</button></div><p class="reportCalcNote">Each master is matched by device, unit and, when supplied, standard code. Reference readings show the same calculations as Uncertainty; customer measurements always come from the SRF raw data.</p><div class="formActions"><button type="button" class="primaryButton" onclick="editUncertaintyMaster(0)">Add uncertainty master</button></div><div class="tableWrap reportMasterTable"><table><thead><tr><th>Device nomenclature</th><th>Unit</th><th>Standard code / ID</th><th>Reference readings</th><th>Action</th></tr></thead><tbody>${uncertaintyMasters.map(row=>`<tr><td>${escapeHtml(row.device)}</td><td>${escapeHtml(row.unit)}</td><td>${escapeHtml(row.standardCode || 'Any standard')}</td><td>${row.points.length}</td><td><button type="button" class="quotationIconButton" aria-label="Edit uncertainty master" title="Edit uncertainty master" onclick="editUncertaintyMaster(${row.id})">✎</button></td></tr>`).join('') || '<tr><td colspan="5">No uncertainty masters yet.</td></tr>'}</tbody></table></div>`);
    }
    function newUncertaintyMasterPoint(){return {pi:'',m1:'',m2:'',m3:'',resolution:'',standardUncertainty:'',standardCoverage:'2',standardAccuracy:'',accuracyDivisor:'1.732',resolutionDivisor:'1.732',repeatDivisor:'1.732',hysteresisDivisor:'1.732',coverage:'2',scope:'',repeatOverride:'',hysteresisOverride:''};}
    function uncertaintyMasterPointRow(point,index){
      return `<tr>${uncertaintyMasterInputs.map(([key,label])=>`<td><input type="number" step="any" ${['pi','m1','m2','m3'].includes(key)?'':'min="0"'} ${key==='pi'?'required':''} aria-label="${escapeHtml(label)} reference ${index+1}" value="${escapeHtml(point[key] || '')}" oninput="updateUncertaintyMasterPoint(${index},'${key}',this.value)"></td>`).join('')}${uncertaintyMasterOutputs.map(([key])=>`<td id="um_${index}_${key}">—</td>`).join('')}<td><button type="button" class="secondaryButton compactButton" onclick="removeUncertaintyMasterPoint(${index})">Remove</button></td></tr>`;
    }
    function editUncertaintyMaster(id){
      const record=uncertaintyMasters.find(row=>row.id===id);if(id && !record)return;
      uncertaintyMasterDraft={id,revision:record?.revision || '',device:record?.device || '',unit:record?.unit || '',standardCode:record?.standardCode || '',points:record?.points.map(point=>Object.assign(newUncertaintyMasterPoint(),point)) || [newUncertaintyMasterPoint()]};
      renderUncertaintyMasterEditor();
    }
    function renderUncertaintyMasterEditor(){
      const d=uncertaintyMasterDraft;
      setContent(`<div class="moduleHeader"><div><h2>${d.id?'Edit':'Add'} uncertainty master</h2><p>Configure reference points for a device and measurement unit.</p></div><button type="button" class="secondaryButton" onclick="renderUncertaintyMasters()">Back</button></div><form id="uncertaintyMasterForm" onsubmit="saveUncertaintyMaster(event)"><div class="formGrid"><label class="field">Device nomenclature *<input id="um_device" list="um_devices" required value="${escapeHtml(d.device)}" oninput="uncertaintyMasterDraft.device=this.value"><datalist id="um_devices">${uncertaintyMasterDevices.map(name=>`<option value="${escapeHtml(name)}"></option>`).join('')}</datalist></label><label class="field">Unit *<select id="um_unit" required onchange="uncertaintyMasterDraft.unit=this.value;refreshUncertaintyMasterTotals()"><option value="">Select unit</option>${uncertaintyMasterUnits.map(unit=>`<option value="${escapeHtml(unit)}" ${unit===d.unit?'selected':''}>${escapeHtml(unit)}</option>`).join('')}</select></label><label class="field">Standard code / ID (optional)<input value="${escapeHtml(d.standardCode)}" oninput="uncertaintyMasterDraft.standardCode=this.value"></label></div><p class="reportCalcNote">Enter one unique DUC reading per row. T1–T3 and resolution are optional reference values for reviewing the calculation. For certificates, matched readings use the SRF’s raw measurements, not these reference measurements. Empty uncertainty inputs can come from the selected standard instrument.</p><div class="tableWrap reportUncertaintyTable"><table><thead><tr>${uncertaintyMasterInputs.map(([,label])=>`<th>${escapeHtml(label)}</th>`).join('')}${uncertaintyMasterOutputs.map(([,label])=>`<th>${escapeHtml(label)}</th>`).join('')}<th>Action</th></tr></thead><tbody id="um_points">${d.points.map(uncertaintyMasterPointRow).join('')}</tbody></table></div><div class="formActions"><button type="button" class="secondaryButton" onclick="addUncertaintyMasterPoint()">Add reference reading</button></div><p id="um_message" role="alert"></p><div class="formActions"><button type="submit" class="primaryButton">Save master</button><button type="button" class="secondaryButton" onclick="renderUncertaintyMasters()">Cancel</button></div></form>`);
      refreshUncertaintyMasterTotals();
    }
    function updateUncertaintyMasterPoint(index,key,value){uncertaintyMasterDraft.points[index][key]=value;refreshUncertaintyMasterTotals();}
    function refreshUncertaintyMasterTotals(){
      uncertaintyMasterDraft.points.forEach((point,index)=>{const result=reportMeasurement(point,Object.assign({},reportCalcDefaults,point),point.resolution);for(const [key] of uncertaintyMasterOutputs){const element=document.getElementById('um_'+index+'_'+key);if(element)element.textContent=result?reportCalcDisplay(result[key],uncertaintyMasterDraft.unit,3):'—';}});
    }
    function addUncertaintyMasterPoint(){uncertaintyMasterDraft.points.push(newUncertaintyMasterPoint());renderUncertaintyMasterEditor();}
    function removeUncertaintyMasterPoint(index){if(uncertaintyMasterDraft.points.length<=1)return;uncertaintyMasterDraft.points.splice(index,1);renderUncertaintyMasterEditor();}
    async function saveUncertaintyMaster(event){
      event.preventDefault();const form=event.currentTarget,button=form.querySelector('button[type="submit"]');button.disabled=true;
      if(!await confirmAction({title:'Save uncertainty master?',message:'These inputs will be available for matching device readings in reports.',confirmLabel:'Save master'})){button.disabled=false;return;}
      portalRpc.withSuccessHandler(function(result){if(!result?.success){button.disabled=false;document.getElementById('um_message').textContent=result?.message || 'Unable to save.';return;}uncertaintyMasters=result.records || [];renderUncertaintyMasters();}).withFailureHandler(function(){button.disabled=false;document.getElementById('um_message').textContent='Unable to contact the server.';}).saveReportUncertaintyMaster(uncertaintyMasterDraft,getSessionToken());
    }

    let reportRawWorkspace=null, reportRawFilter='', reportRawPage=1, reportRawSelection=null;
    function loadReportRawWorkspace() {
      showLoading('Loading SRFs','Please wait while report data is refreshed.');
      portalRpc.withSuccessHandler(function(result){
        if(!result?.success)return showError('Report data unavailable',result?.message || 'Unable to load SRFs.','loadReportRawWorkspace()');
        reportRawWorkspace=result;renderReportRawList();
      }).withFailureHandler(function(){showError('Report data unavailable','Unable to contact the server.','loadReportRawWorkspace()');}).getReportRawWorkspace(getSessionToken());
    }
    function reportRawEntries() {
      return (reportRawWorkspace?.srfs || []).flatMap(srf=>(srf.devices || []).flatMap(device=>Array.from({length:Math.min(10000,Math.max(1,Number(device.quantity)||1))},(_,index)=>({srf,device,unit:index+1,quantity:Number(device.quantity)||1}))));
    }
    function reportRawRecord(entry) {return (reportRawWorkspace?.records || []).find(record=>record.srfRow===entry.srf.row && record.deviceId===entry.device.reportDeviceId && record.unit===entry.unit);}
    function renderReportRawList() {
      const entries=reportRawEntries().filter(entry=>[entry.srf.srfNo,entry.srf.customerName,entry.device.nomenclature,entry.device.serialNo,entry.device.idNo].some(value=>String(value || '').toLowerCase().includes(reportRawFilter)));
      const pages=Math.max(1,Math.ceil(entries.length/PAGE_SIZE));reportRawPage=Math.min(reportRawPage,pages);
      const shown=entries.slice((reportRawPage-1)*PAGE_SIZE,reportRawPage*PAGE_SIZE);
      setContent(`<div class="moduleHeader"><div><h2>Reports</h2><p>Enter raw calibration data for each SRF device.</p></div><button type="button" class="primaryButton" disabled title="Report generation is coming later">Generate report</button></div>
      <div class="formActions"><button type="button" class="primaryButton" aria-current="page">SRF raw data</button>${Object.entries(reportMasterLists).map(([key,list])=>`<button type="button" class="secondaryButton" onclick="loadReportMasterData('${key}')">${escapeHtml(list.title)}</button>`).join('')}<button type="button" class="secondaryButton" onclick="loadUncertaintyMasters()">Uncertainty master</button></div>
      <div class="formActions"><label class="field">Search SRF, customer or device<input type="search" id="reportRawSearch" value="${escapeHtml(reportRawFilter)}" onkeydown="if(event.key==='Enter'){event.preventDefault();filterReportRawList()}"></label><button type="button" class="secondaryButton" onclick="filterReportRawList()">Search</button></div>
      <div class="tableWrap"><table><thead><tr><th>SRF No</th><th>Customer</th><th>Device</th><th>Serial / ID</th><th>Calibration at</th><th>Raw data</th><th>Action</th></tr></thead><tbody>${shown.map(entry=>{const saved=reportRawRecord(entry),ready=reportHasReadings(saved) && reportIsPressureGauge(entry,saved),globalIndex=reportRawEntries().findIndex(item=>item.srf.row===entry.srf.row && item.device.reportDeviceId===entry.device.reportDeviceId && item.unit===entry.unit);return `<tr><td>${escapeHtml(entry.srf.srfNo)}</td><td>${escapeHtml(entry.srf.customerName)}</td><td>${escapeHtml(entry.device.nomenclature || '—')}${entry.quantity>1?' · '+entry.unit+' of '+entry.quantity:''}</td><td>${escapeHtml([entry.device.serialNo,entry.device.idNo].filter(Boolean).join(' / ') || '—')}</td><td>${escapeHtml(entry.device.serviceAt || (/^O\//i.test(entry.srf.srfNo)?'Onsite':'Lab'))}</td><td>${saved?'Saved':'Not entered'}</td><td><div class="reportRowActions"><button type="button" class="secondaryButton compactButton" onclick="openReportRaw(${globalIndex})">${saved?'Edit raw data':'Enter raw data'}</button><button type="button" class="secondaryButton compactButton" ${ready?'':'disabled title="Available for pressure gauges with at least one complete saved raw reading"'} onclick="openReportCalculation(${globalIndex},'certificate')">Certificate</button><button type="button" class="secondaryButton compactButton" ${ready?'':'disabled title="Available for pressure gauges with at least one complete saved raw reading"'} onclick="openReportCalculation(${globalIndex},'uncertainty')">Uncertainty</button></div></td></tr>`;}).join('') || '<tr><td colspan="7">No matching SRF devices.</td></tr>'}</tbody></table></div>
      <div class="formActions"><span>${entries.length} device(s) · Page ${reportRawPage} of ${pages}</span><button type="button" class="secondaryButton compactButton" ${reportRawPage===1?'disabled':''} onclick="changeReportRawPage(-1)">Previous</button><button type="button" class="secondaryButton compactButton" ${reportRawPage===pages?'disabled':''} onclick="changeReportRawPage(1)">Next</button></div>`);
    }
    function filterReportRawList(){reportRawFilter=formValue('reportRawSearch').toLowerCase();reportRawPage=1;renderReportRawList();}
    function changeReportRawPage(delta){reportRawPage+=delta;renderReportRawList();}
    function reportDueDate(value) {
      if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return '';
      const [year,month,day]=value.split('-').map(Number), original=new Date(Date.UTC(year,month-1,day));
      if(original.toISOString().slice(0,10)!==value)return '';
      const result=new Date(Date.UTC(year+1,month-1,Math.min(day,new Date(Date.UTC(year+1,month,0)).getUTCDate())));result.setUTCDate(result.getUTCDate()-1);return result.toISOString().slice(0,10);
    }
    function reportDisplayDate(value) { return /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? value.slice(8,10)+'/'+value.slice(5,7)+'/'+value.slice(0,4) : ''; }
    // Date-only values are stored as ISO and displayed to users as DD/MM/YYYY.
    function reportValidityIso(value){
      const text=String(value ?? '').trim(),iso=text.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/),local=text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if(!iso && !local)return '';
      const year=Number(iso?iso[1]:local[3]),month=Number(iso?iso[2]:local[2]),day=Number(iso?iso[3]:local[1]);
      if(year<1000)return '';
      const date=new Date(Date.UTC(year,month-1,day)),canonical=[String(year).padStart(4,'0'),String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-');
      return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10)===canonical?canonical:'';
    }
    function reportValidityDisplay(value){const text=String(value ?? '').trim(),iso=reportValidityIso(text);return iso?reportDisplayDate(iso):text;}
    function reportRawField(key,label,value,options={}) {
      return `<label class="field"><span>${escapeHtml(label)}</span><input id="raw_${key}" type="${options.type || 'text'}" ${options.readonly?'readonly':''} ${options.auto?'data-report-auto="true"':''} ${options.step?'step="any"':''} ${options.oninput?'oninput="'+options.oninput+'"':''} value="${escapeHtml(String(value ?? ''))}">${options.unit?`<small class="reportUnitSuffix" data-report-unit>${escapeHtml(options.unit)}</small>`:''}</label>`;
    }
    function openReportRaw(index) {
      const entry=reportRawEntries()[index];if(!entry)return;
      reportRawSelection=entry;const saved=reportRawRecord(entry), device=entry.device, srf=entry.srf;
      const matches=reportRawWorkspace.masters.duc.filter(record=>String(record.values[0]).trim().toLowerCase()===String(device.nomenclature || '').trim().toLowerCase());
      const match=matches.length===1?matches[0].values:[], old=saved?.data || {};
      const data=Object.assign({nomenclature:device.nomenclature || '',make:device.make || '',serialNo:device.serialNo || '',codeId:device.idNo || '',condition:'Good',wiNo:match[1] || '',methodCode:match[2] || '',method:match[3] || '',temperature:match[4] || '',humidity:match[5] || '',parameter:'Mechanical : Pressure',standard:[],readings:Array.from({length:9},()=>({}))},old);
      const service=device.serviceAt || (/^O\//i.test(srf.srfNo)?'Onsite':'Lab'), prefix=service==='Onsite'?'BLR / O /':'BLR / L /';
      const standards=reportRawWorkspace.masters.standard, units=reportRawWorkspace.masters.resolution.map(record=>record.values[0]);
      const standardMatches=standards.some(record=>record.values.slice(0,6).every((value,index)=>index===5?reportValidityDisplay(value)===reportValidityDisplay(data.standard?.[index]):String(value || '')===String(data.standard?.[index] || '')));
      if(data.unitName && !units.includes(data.unitName))units.push(data.unitName);
      const autoValues={nomenclature:device.nomenclature,make:device.make,serialNo:device.serialNo,codeId:device.idNo,wiNo:match[1],methodCode:match[2],method:match[3],temperature:match[4],humidity:match[5]};
      const fields=(items)=>items.map(item=>reportRawField(item[0],item[1],data[item[0]],Object.assign({},item[2],{auto:!!autoValues[item[0]] && data[item[0]]===autoValues[item[0]]}))).join('');
      setContent(`<div class="moduleHeader"><div><h2>Raw calibration data</h2><p>Pressure gauge form · ${escapeHtml(srf.srfNo)} · ${escapeHtml(device.nomenclature || 'Device')}${entry.quantity>1?' · '+entry.unit+' of '+entry.quantity:''}</p></div><button type="button" class="secondaryButton" onclick="renderReportRawList()">Back to SRFs</button></div>
      <form id="reportRawForm" onsubmit="saveReportRawForm(event)" oninput="reportMarkManual(event)"><div class="reportRawLegend"><span><i class="reportAutoSwatch"></i> Prefilled or calculated</span><span><i class="reportManualSwatch"></i> Manual entry</span><small>Editable prefilled fields become manual when changed.</small></div><section class="quotationSection"><h3>Certificate of calibration</h3><div class="formGrid">
      ${reportRawField('prefix','Certificate prefix',prefix,{readonly:true})}${reportRawField('certificateSuffix','Certificate number',data.certificateSuffix)}${reportRawField('srfNo','SRF No',srf.srfNo,{readonly:true})}${reportRawField('customer','Customer name',srf.customerName,{readonly:true})}${reportRawField('address','Customer address',srf.customerAddress,{readonly:true})}${reportRawField('service','Calibration done at',service,{readonly:true})}
      ${fields([['dateReceipt','Date of receipt',{type:'date'}],['dateCalibration','Date of calibration',{type:'date',oninput:'updateReportDueDate()'}]])}${reportRawField('dueDate','Recommended calibration due (DD/MM/YYYY)',reportDisplayDate(data.dueDate || reportDueDate(data.dateCalibration || '')),{readonly:true})}
      <label class="field"><span>Condition of DUC on receipt <button type="button" class="inlineEditButton" aria-label="Edit condition" title="Edit condition" onclick="document.getElementById('raw_condition').readOnly=false;document.getElementById('raw_condition').focus()">✎</button></span><input id="raw_condition" readonly value="${escapeHtml(data.condition)}"></label>
      ${fields([['wiNo','Calibration WI no'],['methodCode','Code'],['method','Method used']])}</div>${!match.length && !saved?'<p>No unique DUC master match was found; enter the method details manually.</p>':''}</section>
      <section class="quotationSection"><h3>Device under calibration (DUC) details</h3><div class="formGrid">${fields([['nomenclature','Nomenclature'],['make','Make'],['serialNo','Serial No'],['codeId','Code / ID No'],['rangeStart','Range start',{type:'number',step:true}],['rangeEnd','Range end',{type:'number',step:true}]])}
      <label class="field">Resolution units<select id="raw_unitName" onchange="updateReportReadingUnit()"><option value="">Select unit</option>${units.map(unit=>`<option value="${escapeHtml(unit)}" ${unit===data.unitName?'selected':''}>${escapeHtml(unit)}</option>`).join('')}</select></label>${fields([['resolution','Resolution',{type:'number',step:true,unit:data.unitName || 'Select unit'}],['location','Instrument location'],['accuracy','x (Accuracy ±)',{unit:data.unitName || 'Select unit'}]])}</div></section>
      <section class="quotationSection"><h3>Standard (STD) instrument used</h3><label class="field">Search nomenclature, make / model or serial number<input id="raw_standardSearch" list="reportStandardOptions" placeholder="Search and select a standard" oninput="selectReportStandard()" onchange="selectReportStandard()"></label><datalist id="reportStandardOptions">${standards.map(record=>`<option value="${escapeHtml(reportStandardLabel(record))}"></option>`).join('')}</datalist><div class="reportStandardGrid">${reportMasterLists.standard.fields.slice(0,6).map((field,i)=>`<label class="field">${escapeHtml(field)}<textarea id="raw_standard_${i}" aria-label="Standard ${escapeHtml(field)}" rows="2" ${standardMatches && data.standard?.[i]?'data-report-auto="true"':''} oninput="resizeReportStandard(this)">${escapeHtml(i===5?reportValidityDisplay(data.standard?.[i]):data.standard?.[i] || '')}</textarea></label>`).join('')}</div>${[6,7].map(i=>`<input type="hidden" id="raw_standard_${i}" value="${escapeHtml(data.standard?.[i] || '')}">`).join('')}</section>
      <section class="quotationSection"><h3>Environmental condition</h3><div class="formGrid">${fields([['temperature','Standard temperature'],['humidity','Standard humidity']])}</div><div class="formGrid"><div><strong>Temperature</strong><div class="formGrid">${fields([['temperatureStart','Start (S)'],['temperatureEnd','End (E)']])}</div></div><div><strong>Humidity</strong><div class="formGrid">${fields([['humidityStart','Start (S)'],['humidityEnd','End (E)']])}</div></div></div></section>
      <section class="quotationSection"><h3>Calibration results</h3><div class="formGrid">${fields([['parameter','Parameter']])}<p>All readings are in: <strong id="raw_readingUnit">${escapeHtml(data.unitName || 'Select a resolution unit')}</strong><br><small id="raw_precision"></small></p></div><div class="tableWrap"><table><thead><tr><th>Sl. No.</th><th>DUC reading Pi</th><th>M1 (UP)</th><th>M2 (DOWN)</th><th>M3 (UP)</th><th>Mean Ps</th><th>Deviation (Pi − Ps)</th><th>Action</th></tr></thead><tbody id="raw_readings">${(data.readings?.length?data.readings:[{}]).map((row,i)=>reportReadingRow(row,i)).join('')}</tbody></table></div><button type="button" class="secondaryButton compactButton" onclick="addReportReading()">Add reading</button></section>
      <section class="quotationSection"><h3>Remarks and review</h3><label class="field">Remarks<textarea id="raw_remarks" rows="3">${escapeHtml(data.remarks || '')}</textarea></label><div class="formGrid">${fields([['calibratedBy','Calibrated by'],['checkedBy','Checked by']])}</div></section>
      <p id="raw_message" role="alert"></p><div class="formActions"><button type="submit" class="primaryButton">Save raw data</button><button type="button" class="secondaryButton" onclick="showReportWorkingPdfPreview('raw')">PDF Preview</button><button type="button" class="secondaryButton" onclick="renderReportRawList()">Cancel</button></div>${reportWorkingPdfPreviewMarkup('Raw data')}</form>`);
      document.querySelectorAll('.reportStandardGrid textarea').forEach(resizeReportStandard);updateReportReadingActions();updateReportReadings();
    }
    function reportStandardLabel(record){return [record.values[0],record.values[1],record.values[2],'#'+record.id].filter(Boolean).join(' · ');}
    function resizeReportStandard(element){element.style.height='auto';element.style.height=Math.max(64,element.scrollHeight)+'px';}
    function reportMarkManual(event){const target=event.target;if(target?.dataset?.reportAuto && !target.readOnly)delete target.dataset.reportAuto;}
    function selectReportStandard(){const value=formValue('raw_standardSearch'), record=reportRawWorkspace.masters.standard.find(item=>reportStandardLabel(item)===value);if(record)reportMasterLists.standard.fields.slice(0,8).forEach((_,index)=>{const field=document.getElementById('raw_standard_'+index);field.value=index===5?reportValidityDisplay(record.values[index]):record.values[index] || '';if(index<6){field.dataset.reportAuto='true';resizeReportStandard(field);}});}
    function updateReportDueDate(){document.getElementById('raw_dueDate').value=reportDisplayDate(reportDueDate(formValue('raw_dateCalibration')));}
    function updateReportReadingUnit(){const unit=formValue('raw_unitName');document.getElementById('raw_readingUnit').textContent=unit || 'Select a resolution unit';document.querySelectorAll('[data-report-unit]').forEach(element=>{element.textContent=unit || 'Select unit';});updateReportReadings();}
    function reportReadingDecimals(){const unit=formValue('raw_unitName');const record=reportRawWorkspace.masters.resolution.find(item=>String(item.values[0]).trim()===unit);const increment=String(record?.values[1] ?? '').trim();if(!increment || !Number.isFinite(Number(increment)) || Number(increment)<=0)return null;const parts=increment.toLowerCase().split('e'),fraction=(parts[0].split('.')[1] || '').length,exponent=Number(parts[1] || 0);return Math.min(12,Math.max(0,fraction-exponent));}
    function reportReadingRow(row,index){return `<tr><td data-reading-number>${index+1}</td>${['pi','m1','m2','m3'].map(key=>`<td><input type="number" step="any" aria-label="Reading ${index+1} ${key}" data-reading="${key}" value="${escapeHtml(String(row[key] ?? ''))}" oninput="updateReportReadings()"></td>`).join('')}<td data-mean></td><td data-error></td><td><button type="button" class="quotationIconButton danger" data-remove-reading aria-label="Delete reading ${index+1}" title="Delete reading" onclick="deleteReportReading(this)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"></path></svg></button></td></tr>`;}
    function updateReportReadingActions(){const body=document.getElementById('raw_readings');if(!body)return;const rows=Array.from(body.querySelectorAll('tr'));rows.forEach((row,index)=>{row.querySelector('[data-reading-number]').textContent=String(index+1);row.querySelectorAll('[data-reading]').forEach(input=>input.setAttribute('aria-label','Reading '+(index+1)+' '+input.dataset.reading));const button=row.querySelector('[data-remove-reading]');button.disabled=rows.length<=1;button.title=button.disabled?'At least one reading is required':'Delete reading';button.setAttribute('aria-label','Delete reading '+(index+1));});}
    function addReportReading(){const body=document.getElementById('raw_readings');body.insertAdjacentHTML('beforeend',reportReadingRow({},body.children.length));updateReportReadingActions();}
    async function deleteReportReading(button){const body=document.getElementById('raw_readings'),row=button.closest('tr');if(!body || !row || !body.contains(row) || body.querySelectorAll('tr').length<=1)return;const number=row.querySelector('[data-reading-number]').textContent;const confirmed=await confirmAction({title:'Delete reading '+number+'?',message:'This reading will be removed from the form. Save raw data to apply the change; any saved uncertainty will need to be reviewed.',confirmLabel:'Delete reading',danger:true});if(!confirmed || !body.isConnected || !body.contains(row) || body.querySelectorAll('tr').length<=1)return;row.remove();updateReportReadingActions();updateReportReadings();}
    function updateReportReadings(){const decimals=reportReadingDecimals(), hint=document.getElementById('raw_precision');if(hint)hint.textContent=decimals===null?'Select a unit with a valid decimal point in Resolution Units to apply its precision.':`Mean and deviation are displayed to ${decimals} decimal place${decimals===1?'':'s'}.`;document.querySelectorAll('#raw_readings tr').forEach(row=>{const inputs=Array.from(row.querySelectorAll('input')), values=inputs.map(input=>input.value.trim());const complete=values.slice(1).every(value=>value!=='' && Number.isFinite(Number(value)));const mean=complete?(Number(values[1])+Number(values[2])+Number(values[3]))/3:null;const hasPi=values[0]!=='' && Number.isFinite(Number(values[0]));const format=value=>decimals===null?String(Number(value.toFixed(6))):((Number(value.toFixed(decimals))===0?0:value).toFixed(decimals));row.querySelector('[data-mean]').textContent=complete?format(mean):'—';row.querySelector('[data-error]').textContent=complete && hasPi?format(Number(values[0])-mean):'—';});}
    function currentReportRawData(){
      const keys=['certificateSuffix','dateReceipt','dateCalibration','condition','wiNo','methodCode','method','nomenclature','make','serialNo','codeId','rangeStart','rangeEnd','unitName','resolution','location','accuracy','temperature','humidity','temperatureStart','temperatureEnd','humidityStart','humidityEnd','parameter','remarks','calibratedBy','checkedBy'];
      const data=Object.fromEntries(keys.map(key=>[key,formValue('raw_'+key)]));data.standard=reportMasterLists.standard.fields.slice(0,8).map((_,index)=>formValue('raw_standard_'+index));
      data.readings=Array.from(document.querySelectorAll('#raw_readings tr')).map(row=>Object.fromEntries(Array.from(row.querySelectorAll('input')).map(input=>[input.dataset.reading,input.value])));
      data.dueDate=data.dateCalibration?reportDueDate(data.dateCalibration):'';return data;
    }
    function saveReportRawForm(event){
      event.preventDefault();const entry=reportRawSelection, existing=reportRawRecord(entry), form=event.currentTarget, button=form.querySelector('button[type="submit"]'),data=currentReportRawData();
      button.disabled=true;portalRpc.withSuccessHandler(function(result){if(!result?.success){button.disabled=false;document.getElementById('raw_message').textContent=result?.message || 'Unable to save.';return;}loadReportRawWorkspace();}).withFailureHandler(function(){button.disabled=false;document.getElementById('raw_message').textContent='Unable to contact the server.';}).saveReportRawData({srfRow:entry.srf.row,deviceId:entry.device.reportDeviceId,unit:entry.unit,revision:existing?.revision || 0,data},getSessionToken());
    }

    function reportCompleteReading(row){return ['pi','m1','m2','m3'].every(key=>String(row?.[key] ?? '').trim()!=='' && Number.isFinite(Number(row[key])));}
    function reportHasReadings(record){return !!record && Array.isArray(record.data?.readings) && record.data.readings.some(reportCompleteReading);}
    function reportIsPressureGauge(entry,raw){return /pressure\s+gauge/i.test(String(raw?.data?.nomenclature || entry?.device?.nomenclature || ''));}
    function reportCalcRecord(entry){return (reportRawWorkspace.calculations || []).find(row=>row.srfRow===entry.srf.row && row.deviceId===entry.device.reportDeviceId && row.unit===entry.unit);}
    function reportStandardMasterDefaults(raw){
      const snapshot=raw?.data?.standard || [],normalize=value=>String(value ?? '').trim().replace(/\s+/g,' ').toLowerCase();
      if(!normalize(snapshot[0]))return {values:{},message:'Select a standard instrument in raw data to use its uncertainty master values.'};
      const matches=reportRawWorkspace.masters.standard.filter(record=>[0,1,2].every(index=>normalize(record.values[index])===normalize(snapshot[index])) && (!normalize(snapshot[6]) || normalize(record.values[6])===normalize(snapshot[6])));
      if(matches.length!==1)return {values:{},message:'The saved standard does not uniquely match a master record. Select it again in raw data.'};
      const values=matches[0].values,unit=String(values[11] || '').trim(),readingUnit=String(raw.data.unitName || '').trim();
      if(!values.slice(8,11).some(value=>String(value ?? '').trim()!==''))return {values:{},record:matches[0],unit,message:'Add standard uncertainty, accuracy and scope to this instrument in Standard Instrument Used.'};
      if(!unit || !readingUnit || normalize(unit)!==normalize(readingUnit))return {values:{},record:matches[0],unit,message:'The standard uncertainty unit must match the raw reading unit before master values can be used.'};
      const result={};[['standardUncertainty',8],['standardAccuracy',9],['scope',10]].forEach(([key,index])=>{const value=String(values[index] ?? '').trim();if(value!=='' && Number.isFinite(Number(value)) && Number(value)>=0)result[key]=value;});
      const missing=[['standardUncertainty','standard uncertainty'],['standardAccuracy','standard accuracy'],['scope','accreditation scope']].filter(([key])=>result[key]===undefined).map(([,label])=>label);
      return {values:result,record:matches[0],unit,message:'Values are fetched from the selected standard master in '+unit+'.'+(missing.length?' Missing from master: '+missing.join(', ')+'.':'')+' Manual overrides are retained; save after review.'};
    }
    const reportDeviceMasterFields=['standardUncertainty','standardCoverage','standardAccuracy','accuracyDivisor','resolutionDivisor','repeatDivisor','hysteresisDivisor','coverage','scope'];
    function reportDeviceMasterForRaw(raw,entry){
      const norm=value=>String(value ?? '').trim().replace(/\s+/g,' ').toLowerCase(),data=raw.data || {},code=norm(data.standard?.[6]);
      const candidates=(reportRawWorkspace.masters.uncertainty || []).filter(record=>norm(record.device)===norm(data.nomenclature || entry?.device?.nomenclature) && norm(record.unit)===norm(data.unitName));
      const specific=code?candidates.filter(record=>norm(record.standardCode)===code):[],generic=candidates.filter(record=>!norm(record.standardCode));
      const chosen=specific.length?specific:generic;
      if(chosen.length!==1)return {record:null,message:chosen.length?'More than one matching uncertainty master requires review.':'No uncertainty master matches this device, unit and standard.'};
      return {record:chosen[0],message:'Using the device uncertainty master for matching DUC readings; SRF raw measurements are unchanged.'};
    }
    function reportDevicePointDefaults(deviceMaster,reading){
      const masterPoint=deviceMaster.record?.points.find(point=>String(point.pi ?? '').trim()!=='' && String(reading.pi ?? '').trim()!=='' && Number(point.pi)===Number(reading.pi));
      if(!masterPoint)return {};
      const result={};for(const key of reportDeviceMasterFields){const value=String(masterPoint[key] ?? '').trim();if(value!=='' && Number.isFinite(Number(value)) && Number(value)>=0)result[key]=value;}
      return result;
    }
    const reportCalcDefaults={standardUncertainty:'',standardCoverage:'2',standardAccuracy:'',accuracyDivisor:'1.732',resolutionDivisor:'1.732',repeatDivisor:'1.732',hysteresisDivisor:'1.732',coverage:'2',scope:'',repeatOverride:'',hysteresisOverride:'',uncertaintyOverride:'',piOverride:'',m1Override:'',m2Override:'',m3Override:'',resolutionOverride:''};
    let reportCalculationSelection=null, reportCertificatePdfPreview=null, reportCertificatePreviewGeneration=0;
    function reportCalcNumber(value){return String(value ?? '').trim()!=='' && Number.isFinite(Number(value))?Number(value):null;}
    function reportMeasurement(row,point,resolution){
      if(!reportCompleteReading(row))return null;
      const pi=reportCalcNumber(point.piOverride) ?? Number(row.pi), readings=['m1','m2','m3'].map(key=>reportCalcNumber(point[key+'Override']) ?? Number(row[key])),mean=readings.reduce((a,b)=>a+b,0)/3;
      const spread=Math.max(...readings)-Math.min(...readings), stdev=Math.sqrt(readings.reduce((sum,value)=>sum+(value-mean)**2,0)/2), typeA=stdev/Math.sqrt(3);
      const repeat=reportCalcNumber(point.repeatOverride) ?? spread,hysteresis=reportCalcNumber(point.hysteresisOverride) ?? spread;
      const std=reportCalcNumber(point.standardUncertainty),stdK=reportCalcNumber(point.standardCoverage),accuracy=reportCalcNumber(point.standardAccuracy),accuracyK=reportCalcNumber(point.accuracyDivisor),res=reportCalcNumber(point.resolutionOverride) ?? reportCalcNumber(resolution),resK=reportCalcNumber(point.resolutionDivisor),repeatK=reportCalcNumber(point.repeatDivisor),hystK=reportCalcNumber(point.hysteresisDivisor),coverage=reportCalcNumber(point.coverage),scope=reportCalcNumber(point.scope);
      const available=[std,accuracy,res].every(value=>value!==null && value>=0) && [stdK,accuracyK,resK,repeatK,hystK,coverage].every(value=>value!==null && value>0) && repeat>=0 && hysteresis>=0;
      let u1=null,u2=null,u3=null,u4=null,u5=null,combined=null,effective=null,expanded=null,reported=null;
      if(available){u1=std/stdK;u2=accuracy/accuracyK;u3=res/2/resK;u4=repeat/2/repeatK;u5=hysteresis/2/hystK;combined=Math.hypot(typeA,u1,u2,u3,u4,u5);effective=typeA===0?Infinity:combined**4/(typeA**4/4);expanded=combined*coverage;if(scope!==null && scope>=0)reported=Math.max(expanded,scope);}
      return {pi,meanDuc:pi,m1:readings[0],m2:readings[1],m3:readings[2],resolution:res,readings,mean,deviation:pi-mean,residual:readings[0]-mean,spread,repeat,hysteresis,stdev,count:3,degrees:Infinity,typeA,u1,u2,u3,u4,u5,combined,effective,expanded,scope,reported,certificateUncertainty:reportCalcNumber(point.uncertaintyOverride) ?? reported};
    }
    function reportCalcDisplay(value,unit,extra=0){
      if(value===null || value===undefined || Number.isNaN(value))return '—';if(!Number.isFinite(value))return '∞';
      const record=(reportRawWorkspace?.masters?.resolution || uncertaintyMasterResolutions).find(item=>String(item.values[0]).trim()===String(unit || ''));
      const increment=String(record?.values[1] ?? '').trim(),parts=increment.toLowerCase().split('e'),precision=increment && Number(increment)>0?Math.min(12,Math.max(0,(parts[0].split('.')[1] || '').length-Number(parts[1] || 0)+extra)):6;
      const rounded=Number(value.toFixed(precision));return (rounded===0?0:value).toFixed(precision);
    }
    function reportCalcInput(index,key,label,value){return `<label class="field">${escapeHtml(label)}<input type="number" min="0" step="any" id="reportCalc_${index}_${key}" value="${escapeHtml(String(value ?? ''))}" oninput="updateReportCalculations()"></label>`;}
    function reportCalcDetails(entry,raw){
      const data=raw.data,service=entry.device.serviceAt || (/^O\//i.test(entry.srf.srfNo)?'Onsite':'Lab'),prefix=service==='Onsite'?'BLR / O / ':'BLR / L / ';
      const values=[['Certificate No',prefix+(data.certificateSuffix || '')],['Customer',entry.srf.customerName],['Address',entry.srf.customerAddress],['SRF No',entry.srf.srfNo],['Calibration at',service],['Date of receipt',reportDisplayDate(data.dateReceipt)],['Date of calibration',reportDisplayDate(data.dateCalibration)],['Recommended due',reportDisplayDate(data.dueDate)],['DUC condition',data.condition],['Calibration WI no',data.wiNo],['Code',data.methodCode],['Method',data.method],['Nomenclature',data.nomenclature],['Make',data.make],['Serial No',data.serialNo],['Code / ID',data.codeId],['Range',[data.rangeStart,data.rangeEnd].filter(value=>value!=='').join(' to ')+' '+(data.unitName || '')],['Resolution',(data.resolution || '')+' '+(data.unitName || '')],['Location',data.location],['Accuracy ±',(data.accuracy || '')+' '+(data.unitName || '')],['Temperature',data.temperature],['Humidity',data.humidity],['Temperature start / end',[data.temperatureStart,data.temperatureEnd].filter(Boolean).join(' / ')],['Humidity start / end',[data.humidityStart,data.humidityEnd].filter(Boolean).join(' / ')],['Standard instrument',(data.standard || []).slice(0,6).map((value,index)=>index===5?reportValidityDisplay(value):value).filter(Boolean).join(' · ')],['Parameter',data.parameter],['Calibrated by',data.calibratedBy],['Checked by',data.checkedBy],['Remarks',data.remarks]];
      return `<dl class="reportDetailGrid">${values.map(([label,value])=>`<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value || '—')}</dd></div>`).join('')}</dl>`;
    }
    const reportCertificateDefaultNotes=[
      '1. This calibration certificate refers only to the particular instrument/parameter detailed above.',
      '2. Calibration due date mentioned as per customer request.',
      '3. Nabl-133 guidelines are adopted for use of NABL symbol.',
      '4. Unless otherwise specified the Measurement Data reported is "As Found"-Without any adjustment.',
      '5. Corrections/erasing invalidate the calibration certificate, except for the final page or part provided for incorporation of additional data.',
      '6. Expanded Measurement Uncertainty reported is at approximately 95.45% confidence level with k=2. Units of measurement results and uncertainty are the same as the selected range unless otherwise indicated.',
      '7. Conformity statement is given only if requested by the customer.',
      '8. Certificate issued is only for scientific or industrial purposes only.'
    ].join('\n');
    function reportCertificateSheet(entry,raw,data,points) {
      const d=raw.data,unit=d.unitName || '', service=entry.device.serviceAt || (/^O\//i.test(entry.srf.srfNo)?'Onsite':'Lab');
      const value=x=>escapeHtml(String(x || '—'));
      const cell=(label,x)=>`<div><strong>${escapeHtml(label)}</strong><span>${value(x)}</span></div>`;
      const std=['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity'];
      const rows=d.readings.map((row,i)=>!reportCompleteReading(row)?'':`<tr><td>${i+1}</td>${['pi','m1','m2','m3','mean','deviation','repeat','hysteresis'].map(key=>`<td id="rc_${i}_${key}">—</td>`).join('')}<td><span id="rc_${i}_certificateUncertainty">—</span> <button type="button" class="quotationIconButton" aria-label="Edit expanded uncertainty for reading ${i+1}" title="Edit expanded uncertainty" onclick="toggleCertificateUncertainty(${i})">✎</button><input type="number" min="0" step="any" id="reportCalc_${i}_uncertaintyOverride" value="${escapeHtml(points[i].uncertaintyOverride)}" oninput="updateReportCalculations()" hidden aria-label="Expanded uncertainty override for reading ${i+1}"></td></tr>`).join('');
      return `<article class="reportCertificateSheet"><h2>CERTIFICATE OF CALIBRATION</h2><div class="certificateMeta">${cell('Certificate No',('BLR / '+(service==='Onsite'?'O':'L')+' / '+(d.certificateSuffix || '')))}${cell('SRF No',entry.srf.srfNo)}${cell('Customer name & address',[entry.srf.customerName,entry.srf.customerAddress].filter(Boolean).join('\n'))}${reportRawField('ulr','ULR No',data.ulr)}${cell('Date of receipt',reportDisplayDate(d.dateReceipt))}${reportRawField('issueDate','Date of issue',data.issueDate,{type:'date'})}${cell('Date of calibration',reportDisplayDate(d.dateCalibration))}${cell('Recommended calibration due',reportDisplayDate(d.dueDate))}${cell('Calibration done at',service)}${cell('Condition of DUC on receipt',d.condition)}${cell('Calibration WI no',d.wiNo)}${cell('Code',d.methodCode)}${cell('Method used',d.method)}</div><h3>DEVICE UNDER CALIBRATION (DUC) DETAILS</h3><div class="certificateMeta">${cell('Nomenclature',d.nomenclature)}${cell('Serial No',d.serialNo)}${cell('Make',d.make)}${cell('Code / ID No',d.codeId)}${cell('Range',[d.rangeStart,d.rangeEnd].filter(v=>v!=null && v!=='').join(' to ')+' '+unit)}${cell('Resolution',(d.resolution || '')+' '+unit)}${cell('Instrument location',d.location)}${cell('Accuracy (±)',(d.accuracy || '')+' '+unit)}</div><h3>STANDARD (STD) INSTRUMENT USED</h3><div class="tableWrap"><table><thead><tr>${std.map(x=>`<th>${escapeHtml(x)}</th>`).join('')}</tr></thead><tbody><tr>${std.map((_,i)=>`<td>${value(i===5?reportValidityDisplay(d.standard?.[i]):d.standard?.[i])}</td>`).join('')}</tr></tbody></table></div><div class="certificateMeta">${cell('Environmental condition · Temperature',d.temperature)}${cell('Humidity',d.humidity)}</div><h3>CALIBRATION RESULTS</h3><p>Parameter: ${value(d.parameter)} · All readings are in ${value(unit)}</p><div class="tableWrap"><table><thead><tr><th>Sl. No.</th><th>DUC Pi</th><th>M1 (UP)</th><th>M2 (DOWN)</th><th>M3 (UP)</th><th>Mean Ps</th><th>Deviation</th><th>Repeatability (max)</th><th>Hysteresis (max)</th><th>Expanded uncertainty (±)</th></tr></thead><tbody>${rows}</tbody></table></div><p class="reportCalcNote">Expanded uncertainty uses the larger of calculated uncertainty and scope from the Uncertainty view. A dash means inputs are missing or raw data changed; open Uncertainty to review. The pencil permits an override; clear it to restore the calculation.</p><div class="certificateMeta">${reportRawField('conversionFactor','Conversion factor',data.conversionFactor)}${cell('Remarks',d.remarks)}${cell('Calibrated by',d.calibratedBy)}${reportRawField('reviewedBy','Reviewed & authorized by',data.reviewedBy)}${reportRawField('reviewerRole','Reviewer role',data.reviewerRole)}</div><label class="field reportCertificateNotes">Certificate remarks (review before issuing)<textarea id="raw_certificateNotes" rows="8" maxlength="5000">${escapeHtml(data.certificateNotes===undefined?reportCertificateDefaultNotes:data.certificateNotes)}</textarea></label><p class="certificateEnd">** End of Certificate **</p></article>`;
    }
    const reportUncertaintyColumns=[
      ['Parameter','parameter'],['DUC reading','pi'],['Mean DUC','meanDuc'],['T1','m1'],['T2','m2'],['T3','m3'],['Mean standard Xa','mean'],['Deviation Pi − Ps','deviation'],['Xi − Xa','residual'],['Std dev S','stdev'],['n','count'],['Type A Ua','typeA'],
      ['Uncertainty of STD','standardUncertainty'],['STD factor','standardCoverage'],['U1','u1'],['Accuracy of STD','standardAccuracy'],['Accuracy divisor','accuracyDivisor'],['U2','u2'],['Resolution of DUC','resolution'],['Resolution divisor','resolutionDivisor'],['U3','u3'],['Repeatability (max)','repeat'],['Repeat divisor','repeatDivisor'],['U4','u4'],['Hysteresis (max)','hysteresis'],['Hysteresis divisor','hysteresisDivisor'],['U5','u5'],['Degrees of freedom','degrees'],['Combined uncertainty Uc','combined'],['Effective degrees of freedom','effective'],['Coverage factor','coverage'],['Expanded uncertainty Ue','expanded'],['Scope of accreditation','scope'],['Reported uncertainty','reported']
    ];
    function reportUncertaintySheet(raw,points,master,deviceMaster,pointMasters){
      const inputs={pi:'piOverride',m1:'m1Override',m2:'m2Override',m3:'m3Override',resolution:'resolutionOverride',repeat:'repeatOverride',hysteresis:'hysteresisOverride',standardUncertainty:'standardUncertainty',standardCoverage:'standardCoverage',standardAccuracy:'standardAccuracy',accuracyDivisor:'accuracyDivisor',resolutionDivisor:'resolutionDivisor',repeatDivisor:'repeatDivisor',hysteresisDivisor:'hysteresisDivisor',coverage:'coverage',scope:'scope'};
      const common=[['standardUncertainty','Uncertainty of standard'],['standardAccuracy','Accuracy of standard'],['scope','Scope of accreditation']];
      const record=master.record?.values || [], identity=[record[0],record[1],record[2] && 'Serial: '+record[2],record[4] && 'Traceable: '+record[4],record[5] && 'Validity: '+reportValidityDisplay(record[5])].filter(Boolean).map(escapeHtml).join(' · ');
      const count=raw.data.readings.filter(row=>reportCompleteReading(row) && Object.keys(reportDevicePointDefaults(deviceMaster,row)).length).length;
      const origin=`<section class="reportMasterSource"><strong>Source: Standard Instrument Used</strong><p>${identity || 'No unique standard selected'}</p><p>Master unit: ${escapeHtml(master.unit || 'Not set')} · Reading unit: ${escapeHtml(raw.data.unitName || 'Not set')}</p><div class="reportMasterSourceValues">${common.map(([key,label])=>`<span>${escapeHtml(label)}: <strong>${escapeHtml(master.values[key] ?? 'Not available')}</strong> ${master.values[key]!==undefined?escapeHtml(master.unit || ''):''}</span>`).join('')}</div><small>${escapeHtml(master.message)} Values missing from the master retain any previously saved calculation value. Previously saved values without an explicit override follow the current master.</small><p><strong>Device uncertainty master:</strong> ${escapeHtml(deviceMaster.message)}${deviceMaster.record?' '+count+' reading(s) matched.':''}</p></section>`;
      return `<p class="reportCalcNote">Pressure gauge uncertainty · All measurement values use ${escapeHtml(raw.data.unitName || 'the selected unit')}. Master values fill each reading automatically. Use a pencil to change a value, then save.</p>${origin}<section class="quotationSection"><h3>Values shared by all readings</h3><div class="formGrid">${common.map(([key,label])=>`<label class="field"><span>${escapeHtml(label)} <button type="button" class="inlineEditButton" aria-label="Edit ${escapeHtml(label)} for all readings" title="Edit for all readings" onclick="editReportCommon('${key}')">✎</button></span><input type="number" min="0" step="any" id="reportCommon_${key}" ${points.every((p,i)=>pointMasters[i]?.[key]!==undefined && !p.manualFields.includes(key) && p[key]===pointMasters[i][key])?'class="reportMasterValue"':''} value="${escapeHtml(points.every(p=>p[key]===points[0]?.[key])?points[0]?.[key] || '':'')}" placeholder="Varies or not available" readonly oninput="applyReportCommonField('${key}')"><small id="reportCommonOrigin_${key}">${points.some(p=>p.manualFields.includes(key))?'Includes manual override':points.every((p,i)=>pointMasters[i]?.[key]!==undefined && p[key]===pointMasters[i][key])?'From uncertainty or standard master':'Previously saved or not available'}</small></label>`).join('')}</div><div class="formActions"><button type="button" class="secondaryButton compactButton" onclick="resetReportMasterValues()">Use master values</button></div><p id="reportCommonMessage" role="status"></p></section><div class="tableWrap reportUncertaintyTable"><table><thead><tr>${reportUncertaintyColumns.map(([label])=>`<th>${escapeHtml(label)}</th>`).join('')}<th>Action</th></tr></thead><tbody>${raw.data.readings.map((row,i)=>{if(!reportCompleteReading(row))return '';return `<tr>${reportUncertaintyColumns.map(([label,key])=>{const field=inputs[key];if(field){const source=({pi:row.pi,m1:row.m1,m2:row.m2,m3:row.m3,resolution:raw.data.resolution})[key];const v=points[i][field] || (source ?? '');const fromMaster=pointMasters[i]?.[field]!==undefined && !points[i].manualFields.includes(field) && points[i][field]===pointMasters[i][field],fromDevice=reportDevicePointDefaults(deviceMaster,row)[field]!==undefined;return `<td><input type="number" step="any" ${['pi','m1','m2','m3'].includes(key)?'':'min="0"'} id="reportCalc_${i}_${field}" value="${escapeHtml(String(v))}" ${fromMaster?`class="reportMasterValue" title="${fromDevice?'From device uncertainty master':'From standard instrument master'}"`:''} ${source!==undefined?`data-source="${escapeHtml(String(source))}"`:''} aria-label="${escapeHtml(label)} reading ${i+1}" oninput="markReportRowManual(${i},'${field}',this.value);updateReportCalculations()" disabled></td>`;}if(key==='parameter')return `<td>${escapeHtml(raw.data.parameter || '—')}</td>`;if(key==='count')return '<td>3</td>';if(key==='degrees')return '<td>∞</td>';return `<td id="rc_${i}_${key}">—</td>`;}).join('')}<td><button type="button" class="quotationIconButton" id="reportRowEdit_${i}" aria-label="Edit uncertainty reading ${i+1}" title="Edit reading" onclick="toggleUncertaintyRow(${i})">✎</button></td></tr>`;}).join('')}</tbody></table></div><p class="reportCalcNote">Blue input cells come from the device uncertainty master or standard instrument master. Pencil edits apply only to this calculation; the master and original raw data remain unchanged. Formula cells remain calculated. Effective degrees of freedom follow the workbook denominator of 4.</p>`;
    }
    function applyReportCommonValues(){
      const keys=['standardUncertainty','standardAccuracy','scope'],values=Object.fromEntries(keys.map(key=>[key,formValue('reportCommon_'+key)]));
      if(keys.some(key=>values[key]==='' || !Number.isFinite(Number(values[key])) || Number(values[key])<0)){document.getElementById('reportCommonMessage').textContent='Enter a valid non-negative value in each of the three fields.';return;}
      reportCalculationSelection.points.forEach((point,index)=>{keys.forEach(key=>{markReportRowManual(index,key,values[key]);point[key]=values[key];const input=document.getElementById('reportCalc_'+index+'_'+key);if(input)input.value=values[key];});});
      updateReportCalculations();document.getElementById('reportCommonMessage').textContent='Applied to all readings. Select Save uncertainty data to keep these values.';
    }
    function markReportRowManual(index,key,value){
      if(!reportDeviceMasterFields.includes(key))return;
      const selection=reportCalculationSelection,point=selection?.points[index];if(!point)return;
      const master=selection.pointMasters[index]?.[key],same=master!==undefined && value!=='' && Number(value)===Number(master);
      point.manualFields=point.manualFields.filter(field=>field!==key);if(!same)point.manualFields.push(key);
      const input=document.getElementById('reportCalc_'+index+'_'+key);if(input){input.classList.toggle('reportMasterValue',same);input.title=same?(reportDevicePointDefaults(selection.deviceMaster,selection.raw.data.readings[index])[key]!==undefined?'From device uncertainty master':'From standard instrument master'):'Manual override for this calculation';}
    }
    function editReportCommon(key){const input=document.getElementById('reportCommon_'+key);input.readOnly=false;input.focus();}
    function applyReportCommonField(key){
      const input=document.getElementById('reportCommon_'+key),value=input.value.trim();
      if(value!=='' && (!Number.isFinite(Number(value)) || Number(value)<0))return;
      reportCalculationSelection.points.forEach((point,index)=>{markReportRowManual(index,key,value);point[key]=value;const field=document.getElementById('reportCalc_'+index+'_'+key);if(field)field.value=value;});
      updateReportCalculations();document.getElementById('reportCommonMessage').textContent='Updated all readings. Save uncertainty data to keep the change.';
    }
    function resetReportMasterValues(){
      const selection=reportCalculationSelection,keys=[...new Set(selection.pointMasters.flatMap(point=>Object.keys(point)))];
      if(!keys.length){document.getElementById('reportCommonMessage').textContent=selection.deviceMaster.message;return;}
      selection.points.forEach((point,index)=>Object.entries(selection.pointMasters[index]).forEach(([key,value])=>{point[key]=value;markReportRowManual(index,key,point[key]);const field=document.getElementById('reportCalc_'+index+'_'+key);if(field)field.value=point[key];}));
      keys.forEach(key=>{const input=document.getElementById('reportCommon_'+key);if(input)input.value=selection.points.every(point=>point[key]===selection.points[0][key])?selection.points[0][key]:'';});
      updateReportCalculations();document.getElementById('reportCommonMessage').textContent='Master values applied. Save uncertainty data to keep the change.';
    }
    function toggleCertificateUncertainty(index){const input=document.getElementById('reportCalc_'+index+'_uncertaintyOverride');input.hidden=!input.hidden;if(!input.hidden)input.focus();}
    function toggleUncertaintyRow(index){const button=document.getElementById('reportRowEdit_'+index),row=button.closest('tr'),editing=button.getAttribute('aria-pressed')!=='true';row.querySelectorAll('input').forEach(input=>{input.disabled=!editing;});button.setAttribute('aria-pressed',String(editing));button.title=editing?'Finish editing':'Edit reading';if(editing)row.querySelector('input')?.focus();}
    function captureUncertaintyMaster(){
      const selection=reportCalculationSelection;if(!selection || selection.mode!=='uncertainty')return;updateReportCalculations();
      const raw=selection.raw.data;uncertaintyMasters=reportRawWorkspace.masters.uncertainty || [];uncertaintyMasterResolutions=reportRawWorkspace.masters.resolution || [];uncertaintyMasterUnits=uncertaintyMasterResolutions.map(row=>row.values[0]);uncertaintyMasterDevices=(reportRawWorkspace.masters.duc || []).map(row=>row.values[0]);
      const points=raw.readings.flatMap((reading,index)=>{if(!reportCompleteReading(reading))return [];const point=selection.points[index],reference=Object.assign(newUncertaintyMasterPoint(),point,{pi:reading.pi,m1:point.m1Override || reading.m1,m2:point.m2Override || reading.m2,m3:point.m3Override || reading.m3,resolution:point.resolutionOverride || raw.resolution || ''});return [Object.fromEntries(uncertaintyMasterInputs.map(([key])=>[key,String(reference[key] ?? '')]))];});
      uncertaintyMasterDraft={id:0,revision:'',device:raw.nomenclature || selection.entry.device.nomenclature || '',unit:raw.unitName || '',standardCode:raw.standard?.[6] || '',points};renderUncertaintyMasterEditor();
    }
    function openReportCalculation(index,mode){
      const entry=reportRawEntries()[index],raw=entry && reportRawRecord(entry);if(!reportHasReadings(raw) || !reportIsPressureGauge(entry,raw))return;
      reportCertificatePdfPreview=null;reportCertificatePreviewGeneration++;
      const saved=reportCalcRecord(entry),data=saved?.data || {},stale=!!saved && Number(data.rawRevision)!==Number(raw.revision),master=reportStandardMasterDefaults(raw),deviceMaster=reportDeviceMasterForRaw(raw,entry);
      const devicePoints=raw.data.readings.map(row=>{const point=reportDevicePointDefaults(deviceMaster,row);if(point.standardUncertainty===undefined)delete point.standardCoverage;return point;});
      const pointMasters=devicePoints.map(point=>Object.assign({},master.values,point));
      const points=raw.data.readings.map((_,i)=>{const point=Object.assign({},reportCalcDefaults,data.points?.[i] || {});point.manualFields=Array.isArray(point.manualFields)?point.manualFields.slice():[];Object.entries(pointMasters[i]).forEach(([key,value])=>{if(key!=='standardUncertainty' && !point.manualFields.includes(key))point[key]=value;});if(pointMasters[i].standardUncertainty!==undefined && devicePoints[i].standardUncertainty===undefined && Number(point.standardCoverage)!==2)delete pointMasters[i].standardUncertainty;if(pointMasters[i].standardUncertainty!==undefined && !point.manualFields.includes('standardUncertainty'))point.standardUncertainty=pointMasters[i].standardUncertainty;return point;});
      if(master.values.standardUncertainty!==undefined && points.some((point,i)=>devicePoints[i].standardUncertainty===undefined && Number(point.standardCoverage)!==2))master.message+=' Standard instrument uncertainty is specified at k=2; rows with a different standard factor retain their saved value.';
      reportCalculationSelection={entry,raw,saved,index,mode,points,stale,master,deviceMaster,pointMasters};
      const title=mode==='certificate'?'Certificate':'Uncertainty';
      const missing=raw.data.readings.reduce((count,row,i)=>count+(reportCompleteReading(row) && reportMeasurement(row,points[i],raw.data.resolution).certificateUncertainty===null?1:0),0);
      setContent(`<div class="moduleHeader"><div><h2>${title}</h2><p>Pressure gauge · ${escapeHtml(entry.srf.srfNo)} · Draft</p></div><button type="button" class="secondaryButton" onclick="renderReportRawList()">Back to SRFs</button></div><form id="reportCalculationForm" onsubmit="saveReportCalculation(event)">${stale?'<p role="alert" class="reportCalcNote">Raw data changed after these uncertainty inputs were saved. Review the values in Uncertainty and save them again before using the calculated uncertainty.</p>':mode==='certificate' && missing?`<p role="alert" class="reportCalcNote">Expanded uncertainty is missing for ${missing} reading(s). ${escapeHtml(master.message)} Enter missing values in Uncertainty and save; the DUC resolution must also be entered in raw data.</p>`:''}${mode==='certificate'?reportCertificateSheet(entry,raw,data,points):reportUncertaintySheet(raw,points,master,deviceMaster,pointMasters)}<p id="reportCalculationMessage" role="alert"></p><div class="formActions"><button class="primaryButton" type="submit">Save ${title.toLowerCase()} data</button>${mode==='certificate'?'<button class="secondaryButton" type="button" onclick="showReportCertificatePdfPreview()">PDF Preview</button>':'<button class="secondaryButton" type="button" onclick="showReportWorkingPdfPreview(\'uncertainty\')">PDF Preview</button><button class="secondaryButton" type="button" onclick="captureUncertaintyMaster()">Capture as uncertainty master</button>'}<button class="secondaryButton" type="button" onclick="renderReportRawList()">Cancel</button></div>${mode==='certificate'?'<section id="reportCertificatePreview" hidden aria-label="Certificate PDF preview"><div class="moduleHeader"><div><h2>Certificate PDF Preview</h2><p>Draft preview of the current form values.</p><p id="reportCertificateDownloadName" aria-live="polite"></p></div><div class="formActions"><button type="button" class="primaryButton" id="reportCertificateDownload" onclick="downloadReportCertificatePdf()" disabled>Download PDF</button><button type="button" class="secondaryButton" onclick="closeReportCertificatePreview()">Close preview</button></div></div><div id="reportCertificatePages" class="reportCertificatePages" role="status"></div></section>':reportWorkingPdfPreviewMarkup('Uncertainty')}</form>`);
      updateReportCalculations();
    }
    function updateReportCalculations(){
      const selection=reportCalculationSelection;if(!selection)return;
      selection.raw.data.readings.forEach((reading,i)=>{
        const point=selection.points[i];for(const key of Object.keys(reportCalcDefaults)){const element=document.getElementById('reportCalc_'+i+'_'+key);if(element && !element.disabled){const source=element.dataset?.source;point[key]=source!==undefined && source!=='' && element.value!=='' && Number(element.value)===Number(source)?'':element.value;}}
        const result=reportMeasurement(reading,point,selection.raw.data.resolution);if(!result)return;
        Object.keys(result).forEach(key=>{const element=document.getElementById('rc_'+i+'_'+key);if(element)element.textContent=key==='certificateUncertainty' && selection.stale && !point.uncertaintyOverride?'Review uncertainty':reportCalcDisplay(result[key],selection.raw.data.unitName,selection.mode==='uncertainty'?3:0);});
        for(const [key,value] of [['repeatOverride',result.repeat],['hysteresisOverride',result.hysteresis]]){const field=document.getElementById('reportCalc_'+i+'_'+key);if(field && !point[key])field.placeholder=reportCalcDisplay(value,selection.raw.data.unitName,3);}
      });
      if(selection.mode==='uncertainty')for(const key of ['standardUncertainty','standardAccuracy','scope']){
        const origin=document.getElementById('reportCommonOrigin_'+key),input=document.getElementById('reportCommon_'+key),fromMaster=selection.points.every((point,i)=>selection.pointMasters[i]?.[key]!==undefined && !point.manualFields.includes(key) && point[key]===selection.pointMasters[i][key]);
        if(origin)origin.textContent=selection.points.some(point=>point.manualFields.includes(key))?'Includes manual override':fromMaster?'From uncertainty or standard master':'Previously saved or not available';
        if(input){input.classList?.toggle('reportMasterValue',fromMaster);if(document.activeElement!==input)input.value=selection.points.every(point=>point[key]===selection.points[0]?.[key])?selection.points[0]?.[key] || '':'';}
      }
    }
    function saveReportCalculation(event){
      event.preventDefault();updateReportCalculations();const selection=reportCalculationSelection,old=selection.saved?.data || {},data={...old,points:selection.points};
      if(selection.stale && selection.mode==='certificate'){document.getElementById('reportCalculationMessage').textContent='Review and save the uncertainty after the raw data change before saving the certificate.';return;}
      for(const key of ['ulr','issueDate','conversionFactor','reviewedBy','reviewerRole','certificateNotes']){const element=document.getElementById('raw_'+key);if(element)data[key]=element.value;}
      const button=event.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
      portalRpc.withSuccessHandler(function(result){if(!result?.success){button.disabled=false;document.getElementById('reportCalculationMessage').textContent=result?.message || 'Unable to save.';return;}loadReportRawWorkspace();}).withFailureHandler(function(){button.disabled=false;document.getElementById('reportCalculationMessage').textContent='Unable to contact the server.';}).saveReportCalculations({srfRow:selection.entry.srf.row,deviceId:selection.entry.device.reportDeviceId,unit:selection.entry.unit,rawRevision:selection.raw.revision,revision:selection.saved?.revision || 0,data},getSessionToken());
    }
    function createReportCertificatePdf(selection,metadata){
      if(!window.jspdf?.jsPDF)throw new Error('PDF generator is unavailable. Refresh the page.');
      const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});if(typeof doc.autoTable!=='function')throw new Error('PDF table generator is unavailable.');
      const entry=selection.entry,d=selection.raw.data,unit=String(d.unitName || ''),service=entry.device.serviceAt || (/^O\//i.test(entry.srf.srfNo)?'Onsite':'Lab');
      const val=value=>String(value ?? '').trim() || '—';let y=45,pageCell=null;
      doc.setFont('times','bold');doc.setFontSize(11);doc.text('CERTIFICATE OF CALIBRATION',105,41,{align:'center'});
      const table=(body,options={})=>{doc.autoTable({startY:y,margin:{left:5,right:5,top:45,bottom:8},theme:'grid',styles:{font:'times',fontSize:7.8,cellPadding:0.8,lineColor:[0,0,0],lineWidth:0.15,overflow:'linebreak',textColor:[0,0,0],minCellHeight:4.5},headStyles:{fillColor:[255,255,255],textColor:[0,0,0],fontStyle:'bold',halign:'center',valign:'middle'},body,...options});y=doc.lastAutoTable.finalY;};
      const band=text=>table([[{content:text,colSpan:4,styles:{fillColor:[178,178,178],fontStyle:'bold',halign:'center'}}]],{columnStyles:{0:{cellWidth:36},1:{cellWidth:84},2:{cellWidth:38},3:{cellWidth:42}}});
      const columns={0:{cellWidth:36,fontStyle:'bold'},1:{cellWidth:84},2:{cellWidth:38,fontStyle:'bold'},3:{cellWidth:42}};
      const customer='Customer Name & Address:\n'+[entry.srf.customerName,entry.srf.customerAddress].filter(Boolean).join('\n');
      const certNo=`BLR / ${service==='Onsite'?'O':'L'} / ${d.certificateSuffix || ''}`;
      table([['Certificate No:',certNo,'Page No:', ''],[{content:customer,rowSpan:4,colSpan:2,styles:{fontStyle:'bold',valign:'top'}},'ULR No:',val(metadata.ulr)],['Date of Receipt:',reportDisplayDate(d.dateReceipt)],['Date of Issue:',reportDisplayDate(metadata.issueDate)],['SRF No:',val(entry.srf.srfNo)],['Date of Calibration:',reportDisplayDate(d.dateCalibration),'Recomm Cal Due:',reportDisplayDate(d.dueDate)],['Calibration Done At:',service,'Condition of DUC on Receipt:',val(d.condition)]],{columnStyles:columns,didDrawCell:hook=>{if(hook.section==='body' && hook.row.index===0 && hook.column.index===3)pageCell={x:hook.cell.x+1.2,y:hook.cell.y+3.2,page:doc.internal.getCurrentPageInfo().pageNumber};}});
      table([['Calibration WI no:',val(d.wiNo),val(d.methodCode),'Method Used:',val(d.method)]],{columnStyles:{0:{cellWidth:36,fontStyle:'bold'},1:{cellWidth:42},2:{cellWidth:42,halign:'center'},3:{cellWidth:38,fontStyle:'bold'},4:{cellWidth:42}}});
      band('DEVICE UNDER CALIBRATION (DUC) DETAILS');
      table([['Nomenclature:',val(d.nomenclature),'Serial No:',val(d.serialNo)],['Make:',val(d.make),'Code / ID No:',val(d.codeId)],['Range:',[d.rangeStart,d.rangeEnd].filter(v=>v!=null && v!=='').join(' to ')+' '+unit,'Resolution:',val(d.resolution)+' '+unit],['Instrument Location:',val(d.location),'Accuracy (+/-):',val(d.accuracy)+' '+unit]],{columnStyles:columns});
      band('STANDARD (STD) INSTRUMENT USED');
      const std=(d.standard || []).slice(0,6).concat(Array(6).fill('')).slice(0,6).map((value,index)=>val(index===5?reportValidityDisplay(value):value));
      table([std],{head:[['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity']],columnStyles:{0:{cellWidth:36},1:{cellWidth:32},2:{cellWidth:32},3:{cellWidth:20},4:{cellWidth:47},5:{cellWidth:33}},styles:{font:'times',fontSize:7.2,cellPadding:1,lineColor:[0,0,0],lineWidth:0.15,overflow:'linebreak',textColor:[0,0,0],minCellHeight:7,halign:'center',valign:'middle'},headStyles:{fillColor:[255,255,255],textColor:[0,0,0],fontStyle:'bold',halign:'center',valign:'middle'}});
      table([['Environmental Condition:','Temperature:',val(d.temperature),'Humidity:',val(d.humidity)]],{columnStyles:{0:{cellWidth:36,fontStyle:'bold'},1:{cellWidth:41,fontStyle:'bold'},2:{cellWidth:41},3:{cellWidth:41,fontStyle:'bold'},4:{cellWidth:41}},styles:{font:'times',fontSize:7.8,cellPadding:0.8,lineColor:[0,0,0],lineWidth:0.15,overflow:'linebreak',textColor:[0,0,0],minCellHeight:4.5,halign:'center',valign:'middle'}});
      table([['Calibration Results:','','','']],{theme:'plain',columnStyles:columns,styles:{font:'times',fontSize:7.8,cellPadding:0.8,lineWidth:0,overflow:'linebreak',textColor:[0,0,0],minCellHeight:4.5}});
      table([['Parameter:',val(d.parameter),'All readings are in:',val(unit)]],{columnStyles:columns});
      const dataRows=d.readings.flatMap((row,index)=>{const point=selection.points[index],result=reportMeasurement(row,point,d.resolution);if(!result)return [];const shown=key=>reportCalcDisplay(result[key],unit);const uncertainty=selection.stale && !point.uncertaintyOverride?'Review':shown('certificateUncertainty');return [[String(index+1),shown('pi'),shown('m1'),shown('m2'),shown('m3'),shown('mean'),shown('deviation'),shown('repeat'),shown('hysteresis'),uncertainty]];});
      const span=(content,rowSpan=2)=>({content,rowSpan,styles:{valign:'middle'}});
      table(dataRows,{theme:'grid',head:[[span('Sl.No'),span('DUC Readings\nPi'),{content:'Standard Meter Readings',colSpan:3},span('Mean value\n(M1+M2+M3)/3 Ps'),span('Deviation\nPi-Ps'),span('Repeatability\n(max)'),span('Hysteresis\n(Max)'),span('Expanded Measurement\nUncertainty (+/-)')],['M1 (UP)','M2 (DOWN)','M3 (UP)']],columnStyles:{0:{cellWidth:9},1:{cellWidth:26},2:{cellWidth:20},3:{cellWidth:20},4:{cellWidth:20},5:{cellWidth:21},6:{cellWidth:17},7:{cellWidth:21},8:{cellWidth:20},9:{cellWidth:26}},styles:{font:'times',fontSize:7.1,cellPadding:0.65,lineColor:[0,0,0],lineWidth:0.15,overflow:'linebreak',textColor:[0,0,0],halign:'center',minCellHeight:4.5},headStyles:{fillColor:[255,255,255],textColor:[0,0,0],fontStyle:'bold',halign:'center',valign:'middle',lineWidth:0.15},bodyStyles:{lineWidth:0.15},rowPageBreak:'avoid'});
      const room=height=>{if(y+height>287){doc.addPage();y=45;}};
      room(8);doc.setFont('times','bold');doc.setFontSize(8);doc.text('Conversion Factor: '+val(metadata.conversionFactor),105,y+3,{align:'center'});y+=5;
      doc.text('Remarks:',5,y+3);y+=4;doc.setFont('times','normal');doc.setFontSize(7.3);
      let notes=metadata.certificateNotes===undefined?reportCertificateDefaultNotes:metadata.certificateNotes;
      if(notes===reportCertificateDefaultNotes && selection.points.some(point=>reportCalcNumber(point.coverage)!==2))notes=notes.replace(/6\. Expanded Measurement Uncertainty[^\n]*/, '6. Review the expanded uncertainty coverage factor in the uncertainty record.');
      const remarks=[d.remarks,notes].filter(Boolean).join('\n');
      for(const paragraph of remarks.split('\n')){const lines=doc.splitTextToSize(paragraph,199);for(const line of lines){room(3.1);doc.text(line,5,y+2.5);y+=3.1;}}
      room(23);y+=4;doc.setFont('times','bold');doc.text('** End of Certificate **',105,y+3,{align:'center'});y+=9;
      doc.text('Calibrated by',25,y+3,{align:'center'});doc.text('Reviewed & Authorized by',170,y+3,{align:'center'});y+=8;
      doc.text(val(d.calibratedBy),25,y+3,{align:'center'});doc.text(val(metadata.reviewedBy),170,y+3,{align:'center'});y+=4;if(metadata.reviewerRole)doc.text(metadata.reviewerRole,170,y+3,{align:'center'});
      if(pageCell){doc.setPage(pageCell.page);doc.setFont('times','normal');doc.setFontSize(7.8);doc.text(String(pageCell.page).padStart(2,'0')+' of '+String(doc.internal.getNumberOfPages()).padStart(2,'0'),pageCell.x,pageCell.y);}
      return doc;
    }
    function reportCertificatePdfFileName(srfNo,ulr){
      const part=(value,fallback)=>String(value || '').trim().replace(/[\\/:*?"<>|\x00-\x1f]+/g,'-').replace(/\s+/g,'-').replace(/[. ]+$/g,'') || fallback;
      return part(srfNo,'SRF')+'_'+part(ulr,'NO-ULR')+'.pdf';
    }
    async function showReportCertificatePdfPreview(){
      const selection=reportCalculationSelection;if(!selection || selection.mode!=='certificate')return;
      const generation=++reportCertificatePreviewGeneration;reportCertificatePdfPreview=null;
      updateReportCalculations();const preview=document.getElementById('reportCertificatePreview'),host=document.getElementById('reportCertificatePages'),button=document.getElementById('reportCertificateDownload'),nameLabel=document.getElementById('reportCertificateDownloadName');
      button.disabled=true;nameLabel.textContent='';preview.hidden=false;host.textContent='Preparing PDF preview…';preview.scrollIntoView({behavior:'smooth',block:'start'});
      let pdf;try{
        const metadata=Object.fromEntries(['ulr','issueDate','conversionFactor','reviewedBy','reviewerRole','certificateNotes'].map(key=>[key,formValue('raw_'+key)]));
        const doc=createReportCertificatePdf(selection,metadata),fileName=reportCertificatePdfFileName(selection.entry.srf.srfNo,metadata.ulr),renderer=await loadInvoicePdfRenderer();
        if(!host.isConnected || generation!==reportCertificatePreviewGeneration)return;
        pdf=await renderer.getDocument({data:new Uint8Array(doc.output('arraybuffer')),isEvalSupported:false}).promise;
        if(!host.isConnected || generation!==reportCertificatePreviewGeneration)return;
        host.innerHTML='';for(let i=1;i<=pdf.numPages;i++){
          if(!host.isConnected || generation!==reportCertificatePreviewGeneration)return;
          const page=await pdf.getPage(i),viewport=page.getViewport({scale:1.6}),canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Certificate preview page '+i+' of '+pdf.numPages);host.appendChild(canvas);await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;page.cleanup();
        }
        if(!host.isConnected || generation!==reportCertificatePreviewGeneration)return;
        reportCertificatePdfPreview={doc,fileName};nameLabel.textContent='File name: '+fileName;button.disabled=false;
      }catch(error){if(host.isConnected && generation===reportCertificatePreviewGeneration)host.textContent=error.message || 'Unable to display certificate PDF preview.';}
      finally{if(pdf)await pdf.destroy();}
    }
    function downloadReportCertificatePdf(){
      if(!reportCertificatePdfPreview)return;
      try{reportCertificatePdfPreview.doc.save(reportCertificatePdfPreview.fileName);}catch(error){alert(error.message || 'Unable to download the certificate PDF.');}
    }
    function closeReportCertificatePreview(){reportCertificatePreviewGeneration++;reportCertificatePdfPreview=null;const preview=document.getElementById('reportCertificatePreview');if(preview)preview.hidden=true;}

    let reportWorkingPdfPreview=null,reportWorkingPdfGeneration=0;
    function reportWorkingPdfPreviewMarkup(title){
      return `<section id="reportWorkingPreview" hidden aria-label="${escapeHtml(title)} PDF preview"><div class="moduleHeader"><div><h2>${escapeHtml(title)} PDF Preview</h2><p>Draft preview of the current form values. Preview again after making changes.</p><p id="reportWorkingDownloadName" aria-live="polite"></p></div><div class="formActions"><button type="button" class="primaryButton" id="reportWorkingDownload" onclick="downloadReportWorkingPdf()" disabled>Download PDF</button><button type="button" class="secondaryButton" onclick="closeReportWorkingPreview()">Close preview</button></div></div><div id="reportWorkingPages" class="reportCertificatePages" role="status"></div></section>`;
    }
    function reportWorkingPdfName(entry,kind){
      const clean=value=>String(value || '').trim().replace(/[\\/:*?"<>|\x00-\x1f]+/g,'-').replace(/\s+/g,'-').replace(/[. ]+$/g,'') || 'unknown';
      return [clean(entry.srf.srfNo),clean(entry.device.serialNo || entry.device.idNo || entry.device.nomenclature || 'device'),'unit-'+entry.unit,kind].join('_')+'.pdf';
    }
    function reportWorkingPdfDocument(orientation='portrait'){
      if(!window.jspdf?.jsPDF)throw new Error('PDF generator is unavailable. Refresh the page.');
      const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation,compress:true});
      if(typeof doc.autoTable!=='function')throw new Error('PDF table generator is unavailable.');return doc;
    }
    function createReportRawPdf(entry,d){
      const doc=reportWorkingPdfDocument(),unit=d.unitName || '',service=entry.device.serviceAt || (/^O\//i.test(entry.srf.srfNo)?'Onsite':'Lab');
      const val=value=>String(value ?? '').trim() || '-',standard=(d.standard || []).slice(0,6).concat(Array(6).fill('')).slice(0,6).map((value,i)=>val(i===5?reportValidityDisplay(value):value));let y=15;
      doc.setFont('times','bold');doc.setFontSize(12);doc.text('CERTIFICATE OF CALIBRATION - RAW DATA',105,11,{align:'center'});
      const table=(body,options={})=>{doc.autoTable({startY:y,margin:{left:6,right:6,top:12,bottom:10},theme:'grid',styles:{font:'times',fontSize:8,cellPadding:1.1,lineColor:[0,0,0],lineWidth:.15,overflow:'linebreak',textColor:[0,0,0]},headStyles:{fillColor:[235,235,235],textColor:[0,0,0],fontStyle:'bold',halign:'center'},body,...options});y=doc.lastAutoTable.finalY;};
      const columns={0:{cellWidth:36,fontStyle:'bold'},1:{cellWidth:81},2:{cellWidth:38,fontStyle:'bold'},3:{cellWidth:43}};
      const band=text=>table([[{content:text,colSpan:4,styles:{fillColor:[210,210,210],fontStyle:'bold',halign:'center'}}]],{columnStyles:columns});
      table([['Certificate No:',`BLR / ${service==='Onsite'?'O':'L'} / ${d.certificateSuffix || ''}`,'SRF No:',val(entry.srf.srfNo)],['Customer Name & Address:',[entry.srf.customerName,entry.srf.customerAddress].filter(Boolean).join('\n'),'Date of Receipt:',val(reportDisplayDate(d.dateReceipt))],['Date of Calibration:',val(reportDisplayDate(d.dateCalibration)),'Recomm Cal Due:',val(reportDisplayDate(d.dueDate))],['Calibration Done At:',service,'Condition of DUC on Receipt:',val(d.condition)],['Calibration WI no:',val(d.wiNo),'Code:',val(d.methodCode)],['Method Used:',{content:val(d.method),colSpan:3}]],{columnStyles:columns});
      band('DEVICE UNDER CALIBRATION (DUC) DETAILS');
      table([['Nomenclature:',val(d.nomenclature),'Serial No:',val(d.serialNo)],['Make:',val(d.make),'Code / ID No:',val(d.codeId)],['Range:',[d.rangeStart,d.rangeEnd].filter(v=>v!=='' && v!=null).join(' to ')+' '+unit,'Resolution:',val(d.resolution)+' '+unit],['Instrument Location:',val(d.location),'Accuracy (+/-):',val(d.accuracy)+' '+unit]],{columnStyles:columns});
      band('STANDARD (STD) INSTRUMENT USED');
      table([standard],{head:[['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity']],styles:{font:'times',fontSize:7.3,cellPadding:1,lineColor:[0,0,0],lineWidth:.15,halign:'center',overflow:'linebreak'}});
      table([['Environmental Condition:','Temperature:',val(d.temperature),'Humidity:',val(d.humidity)],['','Start: '+val(d.temperatureStart),'End: '+val(d.temperatureEnd),'Start: '+val(d.humidityStart),'End: '+val(d.humidityEnd)]],{styles:{font:'times',fontSize:7.6,cellPadding:1,lineColor:[0,0,0],lineWidth:.15,halign:'center',overflow:'linebreak'}});
      band('CALIBRATION RESULTS');
      table([['Parameter:',val(d.parameter),'All readings are in:',val(unit)]],{columnStyles:columns});
      const rows=(d.readings || []).map((row,i)=>{const nums=['m1','m2','m3'].map(key=>reportCalcNumber(row[key])),complete=nums.every(value=>value!==null),mean=complete?nums.reduce((a,b)=>a+b,0)/3:null,pi=reportCalcNumber(row.pi);return [String(i+1),val(row.pi),val(row.m1),val(row.m2),val(row.m3),mean===null?'-':reportCalcDisplay(mean,unit),mean===null || pi===null?'-':reportCalcDisplay(pi-mean,unit)];});
      table(rows,{head:[['Sl. No.','DUC reading Pi','M1 (UP)','M2 (DOWN)','M3 (UP)','Mean Ps','Deviation Pi - Ps']],styles:{font:'times',fontSize:8,cellPadding:1,lineColor:[0,0,0],lineWidth:.15,halign:'center',overflow:'linebreak'},rowPageBreak:'avoid'});
      table([['Remarks:',{content:val(d.remarks),colSpan:3}],['Calibrated by:',val(d.calibratedBy),'Checked by:',val(d.checkedBy)]],{columnStyles:columns});return doc;
    }
    function createReportUncertaintyPdf(selection){
      const doc=reportWorkingPdfDocument('landscape'),entry=selection.entry,d=selection.raw.data,unit=d.unitName || '',columns=reportUncertaintyColumns.slice(2),groups=[];
      for(let i=0;i<columns.length;i+=8)groups.push(columns.slice(i,i+8));
      const inputKeys={standardUncertainty:'standardUncertainty',standardCoverage:'standardCoverage',standardAccuracy:'standardAccuracy',accuracyDivisor:'accuracyDivisor',resolutionDivisor:'resolutionDivisor',repeatDivisor:'repeatDivisor',hysteresisDivisor:'hysteresisDivisor',coverage:'coverage'};
      const clean=value=>String(value ?? '').replaceAll('∞','Infinity').replaceAll('—','-').replaceAll('−','-');
      groups.forEach((group,groupIndex)=>{
        if(groupIndex)doc.addPage();
        const header=()=>{doc.setFont('times','bold');doc.setFontSize(11);doc.text('PRESSURE GAUGE - UNCERTAINTY',148.5,9,{align:'center'});doc.setFont('times','normal');doc.setFontSize(8);doc.text('SRF: '+String(entry.srf.srfNo || '-')+'   Device: '+String(d.nomenclature || entry.device.nomenclature || '-')+'   Unit: '+String(unit || '-'),8,15);doc.text('Columns '+(groupIndex+1)+' of '+groups.length,289,15,{align:'right'});if(selection.stale)doc.text('Raw data changed: review and save uncertainty.',8,20);};
        const body=(d.readings || []).flatMap((row,i)=>{const point=selection.points[i],result=reportMeasurement(row,point,d.resolution);if(!result)return [];const item=key=>inputKeys[key]?clean(point[inputKeys[key]] || '-'):key==='parameter'?clean(d.parameter || '-'):clean(reportCalcDisplay(result[key],unit,3));return [[clean(d.parameter || '-'),item('pi'),...group.map(([,key])=>item(key))]];});
        doc.autoTable({startY:selection.stale?23:19,margin:{left:7,right:7,top:selection.stale?23:19,bottom:10},head:[['Parameter','DUC reading',...group.map(([label])=>clean(label))]],body,theme:'grid',styles:{font:'times',fontSize:7,cellPadding:1.2,lineWidth:.15,lineColor:[0,0,0],textColor:[0,0,0],halign:'center',valign:'middle',overflow:'linebreak'},headStyles:{fillColor:[225,225,225],textColor:[0,0,0],fontStyle:'bold'},rowPageBreak:'avoid',didDrawPage:header});
      });return doc;
    }
    async function showReportWorkingPdfPreview(kind){
      const entry=kind==='raw'?reportRawSelection:reportCalculationSelection?.entry;if(!entry || (kind==='uncertainty' && reportCalculationSelection?.mode!=='uncertainty'))return;
      const generation=++reportWorkingPdfGeneration;reportWorkingPdfPreview=null;
      const preview=document.getElementById('reportWorkingPreview'),host=document.getElementById('reportWorkingPages'),button=document.getElementById('reportWorkingDownload'),name=document.getElementById('reportWorkingDownloadName');
      button.disabled=true;name.textContent='';preview.hidden=false;host.textContent='Preparing PDF preview…';preview.scrollIntoView({behavior:'smooth',block:'start'});
      let pdf;try{
        if(kind==='uncertainty')updateReportCalculations();
        const doc=kind==='raw'?createReportRawPdf(entry,currentReportRawData()):createReportUncertaintyPdf(reportCalculationSelection),fileName=reportWorkingPdfName(entry,kind),renderer=await loadInvoicePdfRenderer();
        if(!host.isConnected || generation!==reportWorkingPdfGeneration)return;
        pdf=await renderer.getDocument({data:new Uint8Array(doc.output('arraybuffer')),isEvalSupported:false}).promise;
        if(!host.isConnected || generation!==reportWorkingPdfGeneration)return;
        host.innerHTML='';for(let i=1;i<=pdf.numPages;i++){
          if(!host.isConnected || generation!==reportWorkingPdfGeneration)return;
          const page=await pdf.getPage(i),viewport=page.getViewport({scale:1.6}),canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);canvas.setAttribute('role','img');canvas.setAttribute('aria-label',(kind==='raw'?'Raw data':'Uncertainty')+' preview page '+i+' of '+pdf.numPages);host.appendChild(canvas);await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;page.cleanup();
        }
        if(!host.isConnected || generation!==reportWorkingPdfGeneration)return;
        reportWorkingPdfPreview={doc,fileName};name.textContent='File name: '+fileName;button.disabled=false;
      }catch(error){if(host.isConnected && generation===reportWorkingPdfGeneration)host.textContent=error.message || 'Unable to display PDF preview.';}
      finally{if(pdf)await pdf.destroy();}
    }
    function downloadReportWorkingPdf(){if(reportWorkingPdfPreview)try{reportWorkingPdfPreview.doc.save(reportWorkingPdfPreview.fileName);}catch(error){alert(error.message || 'Unable to download the PDF.');}}
    function closeReportWorkingPreview(){reportWorkingPdfGeneration++;reportWorkingPdfPreview=null;const preview=document.getElementById('reportWorkingPreview');if(preview)preview.hidden=true;}

    function openModule(name, code) {
      if (code === "RP") { loadReportRawWorkspace(); return; }
      if (code === "IN") { loadInvoices(); return; }
      setContent(`
        <div class="moduleDetail">
          <div>
            <div class="moduleBadge">${escapeHtml(code || name.slice(0, 2))}</div>
            <h2>${escapeHtml(name)}</h2>
            <p>This workspace is ready for the next workflow build-out.</p>
          </div>
        </div>
      `);
    }

    function showLoading(title, message) {
      setContent(`
        <div class="loadingState">
          <div>
            <h2>${escapeHtml(title)}</h2>
            <p>${escapeHtml(message)}</p>
          </div>
        </div>
      `);
    }

    function showError(title, message, retryAction) {
      setContent(`
        <div class="emptyState">
          <div>
            <h2>${escapeHtml(title)}</h2>
            <p>${escapeHtml(message)}</p>
            ${retryAction ? `
              <div class="formActions" style="justify-content:center;">
                <button class="secondaryButton compactButton" type="button" onclick="${retryAction}">
                  Try again
                </button>
              </div>
            ` : ""}
          </div>
        </div>
      `);
    }

    function loadCustomersModule() {
      showLoading("Loading customers", "Please wait while customer records are refreshed.");
      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Customers unavailable", (response && response.message) || "Unable to load customers.", "loadCustomersModule()");
            return;
          }
          customers = response.customers || [];
          customerFilter.page = 1;
          renderCustomersModule();
        })
        .withFailureHandler(function() {
          showError("Customers unavailable", "Unable to contact the server.", "loadCustomersModule()");
        })
        .getCustomers(getSessionToken());
    }

    function getFilteredCustomers() {
      const search = normalizeText(customerFilter.search);
      return customers.filter(function(customer) {
        return !search || normalizeText(customer.name).indexOf(search) !== -1 || normalizeText(customer.id).indexOf(search) !== -1;
      });
    }

    function applyCustomerFilters() {
      customerFilter.search = formValue("customerSearchFilter");
      customerFilter.page = 1;
      renderCustomersModule();
    }

    function clearCustomerFilters() {
      customerFilter = { search: "", page: 1 };
      renderCustomersModule();
    }

    function setCustomerPage(page) {
      customerFilter.page = page;
      renderCustomersModule();
    }

    function renderCustomersModule() {
      const filtered = getFilteredCustomers();
      const totalPages = Math.max(Math.ceil(filtered.length / PAGE_SIZE), 1);
      customerFilter.page = clampPage(customerFilter.page, totalPages);
      const pageSlice = getPageSlice(filtered, customerFilter.page);
      setContent(`
        <div class="panelHeader">
          <div><h2>Customers</h2><p>Search by customer name or customer ID, or onboard a new customer.</p></div>
          <div class="panelActions"><button class="secondaryButton compactButton" type="button" onclick="openExportSummary('customer')">Export summary</button><button class="primaryButton compactButton" type="button" onclick="showCustomerOnboardingForm('list')">Onboard Customer</button></div>
        </div>
        <div class="filterPanel">
          <div class="filterGrid">
            <label class="filterField" for="customerSearchFilter">Search<input id="customerSearchFilter" type="search" value="${escapeHtml(customerFilter.search)}" placeholder="Customer name or ID" onkeydown="if(event.key==='Enter'){event.preventDefault();applyCustomerFilters();}"></label>
            <button class="primaryButton compactButton" type="button" onclick="applyCustomerFilters()">Apply</button>
            <button class="secondaryButton compactButton" type="button" onclick="clearCustomerFilters()">Clear</button>
          </div>
        </div>
        ${filtered.length ? `
          <div class="tableWrap"><table>
            <thead><tr><th>Customer ID</th><th>Customer Name</th><th>Address</th><th>SPOC Name</th><th>SPOC Email</th><th>SPOC Ph No</th><th>Alternate SPOC</th><th>Actions</th></tr></thead>
            <tbody>${pageSlice.rows.map(function(customer) {
              const alternate = [customer.alternateSpocName, customer.alternateSpocEmail, customer.alternateSpocPhone].filter(Boolean).join(" · ");
              return `<tr><td>${escapeHtml(displayValue(customer.id))}</td><td><strong>${escapeHtml(displayValue(customer.name))}</strong></td><td class="customerListAddress">${escapeHtml(displayValue(customer.address))}</td><td>${escapeHtml(displayValue(customer.spocName))}</td><td>${escapeHtml(displayValue(customer.spocEmail))}</td><td>${escapeHtml(displayValue(customer.spocPhone))}</td><td>${escapeHtml(displayValue(alternate))}</td><td><div class="listRowActions"><button class="quotationIconButton" type="button" title="Edit customer" aria-label="Edit customer" onclick="editCustomer(${escapeHtml(JSON.stringify(customer.recordId))})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button><button class="quotationIconButton" type="button" title="View customer audit logs" aria-label="View customer audit logs" onclick="showCustomerAuditLogs(${escapeHtml(JSON.stringify(customer.recordId))})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v4H7zM5 5h2M17 5h2v16H5V5M8 11h8M8 15h8M8 19h5"></path></svg></button></div></td></tr>`;
            }).join("")}</tbody>
          </table></div>
          ${renderPagination(filtered.length, customerFilter.page, "setCustomerPage")}
        ` : `<div class="emptyState"><div><h2>No customers found</h2><p>Onboard a customer or change the search.</p></div></div>`}
      `);
    }

    function editCustomer(recordId) {
      const customer = customers.find(function(item) { return item.recordId === recordId; });
      if (!customer) return;
      editingCustomerRecordId = customer.recordId;
      customerOnboardingDraft = {
        name: customer.name, id: customer.id, address: customer.address, gstin: customer.gstin,
        spocName: customer.spocName, spocEmail: customer.spocEmail, spocPhone: customer.spocPhone,
        alternateSpocName: customer.alternateSpocName, alternateSpocEmail: customer.alternateSpocEmail,
        alternateSpocPhone: customer.alternateSpocPhone
      };
      showCustomerOnboardingForm("list");
    }

    function closeCustomerAuditModal() {
      const modal = document.getElementById("customerAuditModal");
      if (modal) modal.remove();
    }

    function renderCustomerAuditDetails(details) {
      details = details || {};
      const rows = [];
      (details.fields || []).forEach(function(change) {
        rows.push(`<li><strong>${escapeHtml(change.field)}:</strong> ${escapeHtml(auditValue(change.from))} → ${escapeHtml(auditValue(change.to))}</li>`);
      });
      if (details.customer) {
        const customer = details.customer;
        [
          ["Customer Name", customer.name], ["Customer ID", customer.id], ["Customer Address", customer.address],
          ["SPOC Name", customer.spocName], ["SPOC Email", customer.spocEmail], ["SPOC Phone", customer.spocPhone],
          ["Alternate SPOC Name", customer.alternateSpocName], ["Alternate SPOC Email", customer.alternateSpocEmail],
          ["Alternate SPOC Phone", customer.alternateSpocPhone]
        ].filter(function(field) { return field[1]; }).forEach(function(field) {
          rows.push(`<li><strong>${escapeHtml(field[0])}:</strong> ${escapeHtml(field[1])}</li>`);
        });
      }
      if (!rows.length) rows.push("<li>No field-level changes were recorded.</li>");
      return `<ul class="auditChangeList">${rows.join("")}</ul>`;
    }

    function showCustomerAuditLogs(recordId) {
      const customer = customers.find(function(item) { return item.recordId === recordId; });
      if (!customer) return;
      closeCustomerAuditModal();
      document.body.insertAdjacentHTML("beforeend", `
        <div id="customerAuditModal" class="auditModalBackdrop" onclick="if(event.target===this) closeCustomerAuditModal()">
          <section class="auditModal" role="dialog" aria-modal="true" aria-labelledby="customerAuditTitle">
            <header class="auditModalHeader"><h3 id="customerAuditTitle">Customer Audit Logs · ${escapeHtml(customer.name)} (${escapeHtml(customer.id)})</h3><button class="secondaryButton compactButton" type="button" onclick="closeCustomerAuditModal()">Close</button></header>
            <div id="customerAuditBody" class="auditModalBody"><div class="loadingState"><div><h2>Loading audit logs</h2><p>Please wait...</p></div></div></div>
          </section>
        </div>
      `);
      portalRpc.withSuccessHandler(function(response) {
        const body = document.getElementById("customerAuditBody");
        if (!body) return;
        if (!response || !response.success) {
          body.innerHTML = `<div class="emptyState"><div><h2>Audit logs unavailable</h2><p>${escapeHtml(response && response.message || "Unable to load audit logs.")}</p></div></div>`;
          return;
        }
        const records = response.records || [];
        body.innerHTML = records.length ? records.map(function(entry) {
          return `<article class="auditEntry"><div class="auditEntryHeader"><strong>${escapeHtml(entry.action)}</strong><span>${escapeHtml(formatDate(entry.actionAt))}</span></div><div class="auditEntryMeta">${escapeHtml(entry.actionBy || "Unknown user")}</div>${renderCustomerAuditDetails(entry.details)}</article>`;
        }).join("") : `<div class="emptyState"><div><h2>No audit history</h2><p>Audit tracking begins with the next creation or update.</p></div></div>`;
      }).withFailureHandler(function() {
        const body = document.getElementById("customerAuditBody");
        if (body) body.innerHTML = `<div class="emptyState"><div><h2>Audit logs unavailable</h2><p>Unable to contact the server.</p></div></div>`;
      }).getCustomerAuditLog(recordId, getSessionToken());
    }

    function showCustomerOnboardingForm(returnMode) {
      customerOnboardingReturn = ['quotation','invoice','srf'].includes(returnMode) ? returnMode : 'list';
      const draft = customerOnboardingDraft || {};
      const isEditing = Boolean(editingCustomerRecordId);
      const renderOnboarding=markup=>{
        if(customerOnboardingReturn==='list'){setContent(markup);return;}
        const dialog=document.createElement('dialog');dialog.id='invoiceCustomerDialog';dialog.className='invoiceCustomerDialog';dialog.setAttribute('aria-label','Onboard customer');
        dialog.innerHTML=markup.replace('id="formStatus"','id="onboardingStatus"');
        dialog.querySelector('.panelHeader p').textContent='Add a customer without leaving this '+customerOnboardingReturn+'. The customer will be added to your list and selected automatically.';
        dialog.querySelector('.panelHeader button').textContent='Close';
        dialog.querySelector('#onboardCustomerButton').textContent='Add & select customer';
        dialog.addEventListener('cancel',event=>{event.preventDefault();cancelCustomerOnboarding();});
        document.body.appendChild(dialog);dialog.showModal();
      };
      renderOnboarding(`
        <div class="panelHeader"><div><h2>${isEditing ? "Edit Customer" : "Customer Onboarding"}</h2><p>${isEditing ? "Update the customer and SPOC information. Changes are recorded in the audit log." : "Create the customer record used by quotations and SRFs."}</p></div><button class="secondaryButton compactButton" type="button" onclick="cancelCustomerOnboarding()">Back</button></div>
        <form id="customerOnboardingForm" onsubmit="event.preventDefault();submitCustomerOnboarding();">
          <section class="deviceEditor">
            <div class="customerOnboardingGrid">
              <label class="field" for="onboardCustomerName">Customer Name <span class="requiredMark">*</span><input id="onboardCustomerName" type="text" value="${escapeHtml(draft.name || "")}" required></label>
              <label class="field" for="onboardCustomerId">Customer ID <span class="requiredMark">*</span><input id="onboardCustomerId" type="text" value="${escapeHtml(draft.id || "")}" placeholder="User-defined ID" required></label>
              <label class="field" for="onboardCustomerAddress">Customer Address <span class="requiredMark">*</span><textarea id="onboardCustomerAddress" required>${escapeHtml(draft.address || "")}</textarea></label>
              <label class="field" for="onboardSpocName">SPOC Name <span class="requiredMark">*</span><input id="onboardSpocName" type="text" value="${escapeHtml(draft.spocName || "")}" required></label>
              <label class="field" for="onboardSpocEmail">SPOC Email<input id="onboardSpocEmail" type="email" value="${escapeHtml(draft.spocEmail || "")}"></label>
              <label class="field" for="onboardGstin">GSTIN<input id="onboardGstin" value="${escapeHtml(draft.gstin || "")}"></label><label class="field" for="onboardSpocPhone">SPOC Ph No <span class="requiredMark">*</span><input id="onboardSpocPhone" type="tel" value="${escapeHtml(draft.spocPhone || "")}" required></label>
              <label class="field" for="onboardAlternateSpocName">Alternate SPOC Name<input id="onboardAlternateSpocName" type="text" value="${escapeHtml(draft.alternateSpocName || "")}"></label>
              <label class="field" for="onboardAlternateSpocEmail">Alternate SPOC Email<input id="onboardAlternateSpocEmail" type="email" value="${escapeHtml(draft.alternateSpocEmail || "")}"></label>
              <label class="field" for="onboardAlternateSpocPhone">Alternate SPOC Ph No<input id="onboardAlternateSpocPhone" type="tel" value="${escapeHtml(draft.alternateSpocPhone || "")}"></label>
            </div>
          </section>
          <div class="formActions"><button id="onboardCustomerButton" class="primaryButton compactButton" type="submit">${isEditing ? "Save Changes" : "Save Customer"}</button><button class="secondaryButton compactButton" type="button" onclick="cancelCustomerOnboarding()">Cancel</button></div>
          <div id="formStatus" class="status" role="status" aria-live="polite"></div>
        </form>
      `);
      const nameInput = document.getElementById("onboardCustomerName");
      if (nameInput) nameInput.focus();
    }

    function collectCustomerOnboardingForm() {
      return {
        recordId: editingCustomerRecordId,
        name: formValue("onboardCustomerName"), id: formValue("onboardCustomerId"), address: formValue("onboardCustomerAddress"), gstin: formValue("onboardGstin").toUpperCase(),
        spocName: formValue("onboardSpocName"), spocEmail: formValue("onboardSpocEmail"), spocPhone: formValue("onboardSpocPhone"),
        alternateSpocName: formValue("onboardAlternateSpocName"), alternateSpocEmail: formValue("onboardAlternateSpocEmail"), alternateSpocPhone: formValue("onboardAlternateSpocPhone")
      };
    }

    function submitCustomerOnboarding() {
      const form = document.getElementById("customerOnboardingForm");
      if (!form.reportValidity()) return;
      if(document.getElementById('onboardCustomerButton').disabled)return;
      customerOnboardingDraft = collectCustomerOnboardingForm();
      const button = document.getElementById("onboardCustomerButton");
      const isEditing = Boolean(editingCustomerRecordId);
      button.disabled = true;
      button.textContent = "Saving...";
      const runner = portalRpc.withSuccessHandler(function(response) {
        if (!response || !response.success) {
          button.disabled = false;
          button.textContent = isEditing ? "Save Changes" : "Save Customer";
          setFormStatus((response && response.message) || "Unable to onboard customer.", "error");
          return;
        }
        if (isEditing) {
          customers = customers.map(function(customer) { return customer.recordId === response.customer.recordId ? response.customer : customer; });
        }
        else {
          customers.push(response.customer);
        }
        customers.sort(function(a, b) { return String(a.name || "").localeCompare(String(b.name || "")); });
        customerOnboardingDraft = {};
        editingCustomerRecordId = "";
        if(customerOnboardingReturn==='invoice') {
          invoiceWorkspace.customers=(invoiceWorkspace.customers || []).filter(customer=>customer.recordId!==response.customer.recordId).concat(response.customer);
          const scrollPosition=window.scrollY;
          const dialog=document.getElementById('invoiceCustomerDialog');if(dialog){dialog.close();dialog.remove();}
          const customerIndex=String(invoiceWorkspace.customers.length-1);
          chooseInvoicePartyCustomer(invoiceOnboardingSection,customerIndex);
          const picker=document.getElementById('invoicePartyCustomer'+invoiceOnboardingSection);picker.value=customerIndex;picker.focus({preventScroll:true});
          window.scrollTo(0,scrollPosition);return;
        }
        if (customerOnboardingReturn === 'srf' || customerOnboardingReturn === 'quotation') {
          const dialog=document.getElementById('invoiceCustomerDialog');if(dialog){dialog.close();dialog.remove();}
        }
        if (customerOnboardingReturn === 'srf') {
          selectedCustomer=response.customer;
          document.getElementById('customerOptions').innerHTML=renderCustomerOptions();
          const input=document.getElementById('customerSearch');input.value=customerOptionLabel(response.customer);
          fillCustomerFields(response.customer);input.focus({preventScroll:true});
          setFormStatus(response.message || 'Customer onboarded successfully.', 'success');return;
        }
        if (customerOnboardingReturn === "quotation") {
          selectedQuotationCustomer = response.customer;
          document.getElementById('quotationCustomerOptions').innerHTML=renderCustomerOptions();
          const input = document.getElementById("quotationCustomerSearch");
          if (input) input.value = customerOptionLabel(response.customer);
          fillQuotationCustomerFields(response.customer);
          setFormStatus(response.message || "Customer onboarded successfully.", "success");
          return;
        }
        renderCustomersModule();
      }).withFailureHandler(function() {
        button.disabled = false;
        button.textContent = isEditing ? "Save Changes" : "Save Customer";
        setFormStatus("Unable to contact the server.", "error");
      });
      if (isEditing) runner.updateCustomer(customerOnboardingDraft, getSessionToken());
      else runner.createCustomer(customerOnboardingDraft, getSessionToken());
    }

    function cancelCustomerOnboarding() {
      if(customerOnboardingReturn!=='list'){
        if(document.getElementById('onboardCustomerButton').disabled)return;
        customerOnboardingDraft={};editingCustomerRecordId="";
        const dialog=document.getElementById('invoiceCustomerDialog');if(dialog){dialog.close();dialog.remove();}return;
      }
      customerOnboardingDraft = {};
      editingCustomerRecordId = "";
      if (customerOnboardingReturn === "quotation") {
        renderQuotationForm();
        return;
      }
      renderCustomersModule();
    }

    function openCustomerOnboardingFromSrf() {
      editingCustomerRecordId='';
      customerOnboardingDraft={name:formValue('customerSearch')};
      showCustomerOnboardingForm('srf');
    }

    function openCustomerOnboardingFromQuotation() {
      const typedName = formValue("quotationCustomerSearch");
      preserveQuotationFormState();
      editingCustomerRecordId = "";
      customerOnboardingDraft = { name: typedName };
      showCustomerOnboardingForm("quotation");
    }

    function loadQuotations(category) {
      loadDashboardMetrics();
      showLoading("Loading quotations", "Please wait while quotation records are refreshed.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Quotations unavailable", (response && response.message) || "Unable to load quotations.", "loadQuotations()");
            return;
          }

          quotationRecords = response.records || [];
          quotationInstrumentCatalog = response.instruments || [];
          if (category === "calibration" || category === "sales") {
            openQuotationCategory(category);
            return;
          }
          activeQuotationCategory = "";
          renderQuotationCategorySelection();
        })
        .withFailureHandler(function() {
          showError("Quotations unavailable", "Unable to contact the server.", "loadQuotations()");
        })
        .getQuotations(getSessionToken());
    }

    function quotationCategoryForRecord(record) {
      const type = normalizeText(record && record.type);
      return type.indexOf("sales") !== -1 ? "sales" : "calibration";
    }

    function quotationCategoryRecords(category) {
      return quotationRecords.filter(function(record) {
        return quotationCategoryForRecord(record) === category;
      });
    }

    function renderQuotationCategorySelection() {
      const calibrationRecords = quotationCategoryRecords("calibration");
      const salesRecords = quotationCategoryRecords("sales");

      function categoryValue(records) {
        return records.reduce(function(sum, record) {
          return sum + Number(record.grandTotal || 0);
        }, 0);
      }

      setContent(`
        ${moduleMetricsMarkup("quotation")}
        <div class="panelHeader">
          <div>
            <h2>Quotation</h2>
            <p>Select a quotation workspace to view or create the corresponding quotations.</p>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="openExportSummary('quotation')">Export summary</button>
        </div>
        ${renderWorkflowBanner("quotation", "Quotation workspaces", "Calibration and sales quotations are managed separately while retaining the same calculations and approval workflow.")}
        <div class="quotationCategoryGrid">
          <button class="quotationCategoryCard" type="button" onclick="openQuotationCategory('calibration')">
            <strong>Calibration Quotation</strong>
            <span>Calibration, Mapping, Service, and Service &amp; Calibration</span>
            <em>${calibrationRecords.length} quotations · Rs ${escapeHtml(formatCurrency(categoryValue(calibrationRecords)))}</em>
          </button>
          <button class="quotationCategoryCard" type="button" onclick="openQuotationCategory('sales')">
            <strong>Sales Quotation</strong>
            <span>Sales and Sales &amp; Calibration</span>
            <em>${salesRecords.length} quotations · Rs ${escapeHtml(formatCurrency(categoryValue(salesRecords)))}</em>
          </button>
        </div>
      `);
    }

    function openQuotationCategory(category) {
      activeQuotationCategory = category === "sales" ? "sales" : "calibration";
      quotationFilter = { customer: "", item: "", type: "", status: "", page: 1 };
      renderQuotationList();
    }

    function quotationSummary(record) {
      const items = normalizeQuotationItems(record);

      if (!items.length) {
        return "-";
      }

      return items.length + (items.length === 1 ? " item" : " items");
    }

    function quotationQuantityCount(record) {
      const totalsByUnit = {};
      normalizeQuotationItems(record).forEach(function(item) {
        const quantity = Number(item.quantity || 0);
        const unitType = item.unitType || "Nos";
        if (Number.isFinite(quantity) && quantity > 0) totalsByUnit[unitType] = (totalsByUnit[unitType] || 0) + quantity;
      });
      return QUOTATION_UNIT_TYPE_OPTIONS.filter(function(unitType) {
        return totalsByUnit[unitType];
      }).map(function(unitType) {
        return Number(totalsByUnit[unitType].toFixed(2)) + " " + unitType;
      }).join(" + ") || "-";
    }

    function getFilteredQuotationItems() {

      return quotationRecords.map(function(record, index) {
          return {
            record: record,
            index: index
          };
        })
        .sort(function(a,b) { return documentNumberCompareDesc(a.record,b.record,"quotationNo"); })
        .filter(function(item) {
          const record = item.record;
          const status = record.status || "Generated";
          return quotationCategoryForRecord(record) === activeQuotationCategory &&
            (!quotationFilter.customer || normalizeText(quotationCustomerLabel(record)).includes(normalizeText(quotationFilter.customer))) &&
            (!quotationFilter.item || normalizeQuotationItems(record).some(function(line) { return normalizeText(quotationInstrumentLabel(line)).includes(normalizeText(quotationFilter.item)); })) &&
            (!quotationFilter.type || record.type === quotationFilter.type) &&
            (!quotationFilter.status || status === quotationFilter.status);
        });
    }

    function quotationCustomerLabel(record) {
      if (!record) return "";
      return record.customerId
        ? String(record.customerName || "") + " (" + String(record.customerId) + ")"
        : String(record.customerName || "");
    }

    function renderQuotationFilters(filteredCount) {
      const categoryRecords = quotationCategoryRecords(activeQuotationCategory);
      const types = uniqueValues(categoryRecords, function(record) {
        return record.type;
      });
      const statuses = uniqueValues(categoryRecords, function(record) {
        return record.status || "Generated";
      });

      return `
        <div class="filterPanel">
          <div class="filterHeader">
            <strong>Quotation Filters</strong>
            <span>${filteredCount} of ${categoryRecords.length} records</span>
          </div>
          <div class="filterGrid">
            <label class="filterField" for="quotationCustomerFilter">Customer
              <input id="quotationCustomerFilter" type="search" list="quotationFilterCustomers" value="${escapeHtml(quotationFilter.customer || "")}" placeholder="Customer name or ID" oninput="updateQuotationFilterItemOptions()">
              <datalist id="quotationFilterCustomers">${uniqueValues(categoryRecords, quotationCustomerLabel).map(function(customer) { return `<option value="${escapeHtml(customer)}"></option>`; }).join("")}</datalist>
            </label>
            <label class="filterField" for="quotationItemFilter">Item
              <input id="quotationItemFilter" type="search" list="quotationFilterItems" value="${escapeHtml(quotationFilter.item || "")}" placeholder="Search customer’s quotation items">
              <datalist id="quotationFilterItems">${quotationFilterItemOptions(quotationFilter.customer)}</datalist>
            </label>
            <label class="filterField" for="quotationTypeFilter">
              Type
              <select id="quotationTypeFilter">
                ${renderSelectOptions(types, quotationFilter.type, "All types")}
              </select>
            </label>
            <label class="filterField" for="quotationStatusFilter">
              Status
              <select id="quotationStatusFilter">
                ${renderSelectOptions(statuses, quotationFilter.status, "All statuses")}
              </select>
            </label>
            <button class="primaryButton compactButton" type="button" onclick="applyQuotationFilters()">
              Apply
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="clearQuotationFilters()">
              Clear
            </button>
          </div>
        </div>
      `;
    }

    function quotationFilterItemOptions(customer) {
      const search = normalizeText(customer || "");
      const names = new Set();
      quotationCategoryRecords(activeQuotationCategory).forEach(function(record) {
        if (!search || normalizeText(quotationCustomerLabel(record)).includes(search)) {
          normalizeQuotationItems(record).forEach(function(item) { names.add(quotationInstrumentLabel(item)); });
        }
      });
      return Array.from(names).sort().map(function(name) { return `<option value="${escapeHtml(name)}"></option>`; }).join("");
    }

    function updateQuotationFilterItemOptions() {
      document.getElementById("quotationFilterItems").innerHTML = quotationFilterItemOptions(formValue("quotationCustomerFilter"));
    }

    function applyQuotationFilters() {
      quotationFilter.customer = formValue("quotationCustomerFilter");
      quotationFilter.item = formValue("quotationItemFilter");
      quotationFilter.type = formValue("quotationTypeFilter");
      quotationFilter.status = formValue("quotationStatusFilter");
      quotationFilter.page = 1;
      renderQuotationList();
    }

    function clearQuotationFilters() {
      quotationFilter = {
        customer: "", item: "",
        type: "",
        status: "",
        page: 1
      };
      renderQuotationList();
    }

    function setQuotationPage(page) {
      quotationFilter.page = page;
      renderQuotationList();
    }

    function renderQuotationAction(record) {
      if (record.srfNo) {
        return `<span class="statusPill">SRF generated · ${escapeHtml(record.srfNo)}</span>`;
      }

      return `
        <button class="primaryButton compactButton quotationSrfButton" type="button" onclick="generateSrfForQuotation(${escapeHtml(JSON.stringify(record.quotationNo))})">
          Generate SRF
        </button>
      `;
    }

    function renderQuotationList() {
      const categoryRecords = quotationCategoryRecords(activeQuotationCategory);
      const categoryTitle = activeQuotationCategory === "sales" ? "Sales Quotations" : "Calibration Quotations";
      let body = `
        <div class="emptyState">
          <div>
            <h2>No quotations found</h2>
            <p>Create a quotation before generating the SRF workflow.</p>
          </div>
        </div>
      `;

      if (categoryRecords.length) {
        const filteredItems = getFilteredQuotationItems();
        const totalPages = Math.max(Math.ceil(filteredItems.length / PAGE_SIZE), 1);
        quotationFilter.page = clampPage(quotationFilter.page, totalPages);
        const pageSlice = getPageSlice(filteredItems, quotationFilter.page);

        body = `
          ${renderQuotationFilters(filteredItems.length)}
          ${filteredItems.length ? `
            <div class="tableWrap">
              <table class="quotationListTable">
                <thead>
                  <tr>
                    <th>Quotation No</th>
                    <th>Type</th>
                    <th>Customer Name / ID</th>
                    <th>Items</th>
                    <th>Qty</th>
                    <th>Grand Total</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${pageSlice.rows.map(function(item) {
                    const record = item.record;

                    return `
                      <tr>
                        <td>${escapeHtml(record.quotationNo)}</td>
                        <td>${escapeHtml(record.type)}</td>
                        <td>${escapeHtml(quotationCustomerLabel(record))}</td>
                        <td>${escapeHtml(quotationSummary(record))}</td>
                        <td><strong>${escapeHtml(quotationQuantityCount(record))}</strong></td>
                        <td>Rs ${escapeHtml(formatCurrency(record.grandTotal))}</td>
                        <td>${escapeHtml(formatDate(record.createdAt))}</td>
                        <td><div class="quotationListActions">
                          ${renderQuotationAction(record)}
                          <button class="quotationIconButton" type="button" title="PDF Preview" aria-label="PDF Preview" onclick="showQuotationPdfPreviewFromList(${item.index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l4 4V21.5H6z"></path><path d="M14 2.5v4h4M8.5 16.5h7M8.5 12.5h7"></path></svg></button>
                          <button class="quotationIconButton" type="button" title="Edit quotation" aria-label="Edit quotation" onclick="editQuotationFromList(${item.index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button>
                          <button class="quotationIconButton" type="button" title="Audit Logs" aria-label="Audit Logs" onclick="showQuotationAuditLogs(${item.index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v4H7zM5 5h2M17 5h2v16H5V5M8 11h8M8 15h8M8 19h5"></path></svg></button>
                        </div></td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
            ${renderPagination(filteredItems.length, quotationFilter.page, "setQuotationPage")}
          ` : `
            <div class="emptyState">
              <div>
                <h2>No matching quotations</h2>
                <p>Adjust the highlighted filters to widen the result set.</p>
              </div>
            </div>
          `}
        `;
      }

      setContent(`
        <div class="quotationWorkspace">
        ${moduleMetricsMarkup("quotation")}
        <div class="panelHeader">
          <div>
            <span class="quotationEyebrow">QUOTATION WORKSPACE</span>
            <h2>${escapeHtml(categoryTitle)}</h2>
            <p>Create quotations first, then generate SRFs from approved quotation data.</p>
          </div>
          <div class="panelActions">
            <button class="secondaryButton compactButton" type="button" onclick="renderQuotationCategorySelection()">
              Back to Quotation Types
            </button>
            <button class="primaryButton compactButton" type="button" onclick="showQuotationForm()">
              Add Quotation
            </button>
          </div>
        </div>
        ${renderWorkflowBanner("quotation", "Quotation workflow", "Build the commercial estimate first. Generate SRF opens a pre-filled SRF draft for the remaining technical details.")}
        ${body}
        </div>
      `);
    }

    function recordQuotationAuditAction(record, action, details) {
      if (!record || !record.quotationNo) return;
      portalRpc
        .withSuccessHandler(function() {})
        .withFailureHandler(function() {})
        .logQuotationAction(record.quotationNo, action, details || {}, getSessionToken());
    }

    function editQuotationFromList(index) {
      const record = quotationRecords[index];
      if (!record) return;
      activeQuotationCategory = quotationCategoryForRecord(record);
      currentQuotationDraft = record;
      isEditingQuotation = true;
      recordQuotationAuditAction(record, "Edit Opened", { itemCount: normalizeQuotationItems(record).length });

      if (customers.length) {
        editCurrentQuotation();
        return;
      }

      showLoading("Loading quotation", "Loading customer information for editing.");
      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Customers unavailable", (response && response.message) || "Unable to load customers.", "loadQuotations()");
            return;
          }
          customers = response.customers || [];
          editCurrentQuotation();
        })
        .withFailureHandler(function() {
          showError("Customers unavailable", "Unable to contact the server.", "loadQuotations()");
        })
        .getCustomers(getSessionToken());
    }

    function closeQuotationAuditModal() {
      const modal = document.getElementById("quotationAuditModal");
      if (modal) modal.remove();
    }

    function auditValue(value) {
      if (value === undefined || value === null || value === "") return "-";
      return typeof value === "object" ? JSON.stringify(value) : String(value);
    }

    function renderQuotationAuditDetails(details) {
      details = details || {};
      const rows = [];
      (details.fields || []).forEach(function(change) {
        rows.push(`<li><strong>${escapeHtml(change.field)}:</strong> ${escapeHtml(auditValue(change.from))} → ${escapeHtml(auditValue(change.to))}</li>`);
      });
      (details.items || []).forEach(function(item) {
        if (item.changes && item.changes.length) {
          item.changes.forEach(function(change) {
            rows.push(`<li><strong>Item ${escapeHtml(item.item)} ${escapeHtml(change.field)}:</strong> ${escapeHtml(auditValue(change.from))} → ${escapeHtml(auditValue(change.to))}</li>`);
          });
        }
        else {
          rows.push(`<li><strong>Item ${escapeHtml(item.item)}:</strong> ${escapeHtml(item.action)}</li>`);
        }
      });
      if (details.quotation) {
        rows.push(`<li>Initial quotation created with ${escapeHtml(details.quotation.itemCount || normalizeQuotationItems(details.quotation).length)} item(s), total Rs ${escapeHtml(formatCurrency(details.quotation.grandTotal))}.</li>`);
      }
      if (details.srfNo) rows.push(`<li>SRF ${escapeHtml(details.srfNo)} generated for ${escapeHtml(details.deviceCount || 0)} device(s).</li>`);
      if (details.from) rows.push(`<li><strong>Email sent from:</strong> ${escapeHtml(details.from)}</li>`);
      if (details.to) rows.push(`<li><strong>Email sent to:</strong> ${escapeHtml(details.to)}</li>`);
      if (details.cc) rows.push(`<li><strong>CC:</strong> ${escapeHtml(details.cc)}</li>`);
      if (details.subject) rows.push(`<li><strong>Subject:</strong> ${escapeHtml(details.subject)}</li>`);
      if (!rows.length) rows.push("<li>No field-level changes recorded for this action.</li>");
      return `<ul class="auditChangeList">${rows.join("")}</ul>`;
    }

    function showQuotationAuditLogs(index) {
      const record = quotationRecords[index];
      if (!record || !record.quotationNo) return;
      closeQuotationAuditModal();
      document.body.insertAdjacentHTML("beforeend", `
        <div id="quotationAuditModal" class="auditModalBackdrop" onclick="if(event.target===this) closeQuotationAuditModal()">
          <section class="auditModal" role="dialog" aria-modal="true" aria-labelledby="auditModalTitle">
            <header class="auditModalHeader"><h3 id="auditModalTitle">Audit Logs · ${escapeHtml(record.quotationNo)}</h3><button class="secondaryButton compactButton" type="button" onclick="closeQuotationAuditModal()">Close</button></header>
            <div id="quotationAuditBody" class="auditModalBody"><div class="loadingState"><div><h2>Loading audit logs</h2><p>Please wait...</p></div></div></div>
          </section>
        </div>
      `);
      portalRpc
        .withSuccessHandler(function(response) {
          const body = document.getElementById("quotationAuditBody");
          if (!body) return;
          if (!response || !response.success) {
            body.innerHTML = `<div class="emptyState"><div><h2>Audit logs unavailable</h2><p>${escapeHtml(response && response.message || "Unable to load audit logs.")}</p></div></div>`;
            return;
          }
          const records = response.records || [];
          body.innerHTML = records.length ? records.map(function(entry) {
            return `<article class="auditEntry"><div class="auditEntryHeader"><strong>${escapeHtml(entry.action)}</strong><span>${escapeHtml(formatDate(entry.actionAt))}</span></div><div class="auditEntryMeta">${escapeHtml(entry.actionBy || "Unknown user")}</div>${renderQuotationAuditDetails(entry.details)}</article>`;
          }).join("") : `<div class="emptyState"><div><h2>No audit history</h2><p>Audit tracking starts with new actions on this quotation.</p></div></div>`;
        })
        .withFailureHandler(function() {
          const body = document.getElementById("quotationAuditBody");
          if (body) body.innerHTML = `<div class="emptyState"><div><h2>Audit logs unavailable</h2><p>Unable to contact the server.</p></div></div>`;
        })
        .getQuotationAuditLog(record.quotationNo, getSessionToken());
    }

    let quotationSourceSrfs = [];
    function showQuotationForm() {
      showLoading("Loading SRFs", "Checking for SRFs without a quotation.");
      portalRpc.withSuccessHandler(function(response) {
        if (!response || !response.success) { showError("SRFs unavailable", (response && response.message) || "Unable to load SRFs.", "loadQuotations()"); return; }
        quotationSourceSrfs = (response.records || []).filter(function(srf) {
          return !srf.quotationNo && !quotationRecords.some(function(quote) {
            return String(quote.srfNo || "").split(",").some(function(no) { return no.trim() === String(srf.srfNo).trim(); });
          });
        });
        setContent(`<div class="panelHeader"><div><h2>New quotation</h2><p>Choose how to create this quotation.</p></div><button class="secondaryButton compactButton" onclick="renderQuotationList()">Back</button></div>
          <div class="quotationCategoryGrid"><button class="quotationCategoryCard" type="button" onclick="startQuotationForm()"><strong>Fresh quotation</strong><span>Start a new quotation.</span></button>
          <button class="quotationCategoryCard" type="button" onclick="chooseQuotationSrf()"><strong>Quotation against SRFs</strong><span>${quotationSourceSrfs.length} SRFs available without a quotation</span></button></div>`);
      }).withFailureHandler(function() { showError("SRFs unavailable", "Unable to contact the server.", "loadQuotations()"); }).getSRFs(getSessionToken());
    }
    function quotationSrfsSameCustomer(records) {
      const clean = function(value) { return String(value || "").trim().replace(/\s+/g, " ").toLowerCase(); };
      const ids = records.map(function(record) { return clean(record.customerId); });
      if (new Set(ids.filter(Boolean)).size > 1) return false;
      if (ids.every(Boolean)) return true;
      const names = records.map(function(record) { return clean(record.customerName); });
      return names.every(Boolean) && new Set(names).size === 1;
    }
    let quotationSrfSelection = new Set(), quotationSrfCustomer = "";
    function chooseQuotationSrf() {
      quotationSrfSelection = new Set(); quotationSrfCustomer = "";
      setContent(`<style>
        .quoteSourceGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin:20px 0}
        .quoteSourceCard{border:1px solid #d6dce9;border-radius:14px;padding:18px;background:#fff;box-shadow:0 3px 12px #23345b0a}
        .quoteSourceCard:has(input:checked){border:2px solid #6545a5;padding:17px;background:#f5f0ff;box-shadow:0 0 0 3px #6545a512}
        .quoteSourceCard:has(input:focus-visible){outline:3px solid #6545a5;outline-offset:3px}
        .quoteSourceTop{display:flex;align-items:center;gap:10px;cursor:pointer}.quoteSourceTop input{width:19px;height:19px;accent-color:#6545a5;flex-shrink:0}.quoteSourceTop strong{flex:1;overflow-wrap:anywhere}.quoteScope{font-size:12px;font-weight:700;padding:5px 9px;border-radius:20px;background:#e8e0f7;color:#513a83}
        .quoteSourceFooter{position:sticky;bottom:0;background:#fff;border:1px solid #dce0ea;border-radius:14px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;box-shadow:0 -4px 20px #25304b0a}
      </style><div class="panelHeader"><div><h2>Select SRFs for quotation</h2><p>Choose one customer, then select their SRFs without quotations. NABL and non-NABL work can be combined.</p></div><button class="secondaryButton compactButton" onclick="showQuotationForm()">Back</button></div>
        ${quotationSourceSrfs.length ? `<section class="filterPanel"><div class="filterGrid"><label class="field">Find customer<input id="quoteSourceCustomerSearch" type="search" placeholder="Search by name or customer ID" oninput="filterQuotationSourceCustomers()"></label><label class="field">Customer<select id="quoteSourceCustomer" onchange="filterQuotationSourceSrfs()"></select></label></div></section><section class="filterPanel" style="margin-top:16px"><div class="filterGrid"><label class="field">Search SRFs / devices<input id="quoteSourceSearch" type="search" placeholder="SRF number, device or serial number" oninput="filterQuotationSourceSrfs()"></label></div><div class="formActions"><button type="button" class="secondaryButton compactButton" onclick="selectVisibleQuotationSrfs()">Select shown SRFs</button><button type="button" class="secondaryButton compactButton" onclick="quotationSrfSelection.clear();filterQuotationSourceSrfs()">Clear selection</button><span id="quoteSourceCount" aria-live="polite"></span></div></section><div id="quoteSourceChoices" class="quoteSourceGrid"></div><div class="quoteSourceFooter"><strong id="quoteSourceSummary" aria-live="polite">No SRFs selected</strong><div class="formActions"><button class="secondaryButton" onclick="showQuotationForm()">Back</button><button id="quoteSourceContinue" class="primaryButton" disabled onclick="startSelectedSrfQuotation()">Continue to quotation →</button></div></div>` : `<p>No SRFs are available without a quotation. You can create a fresh quotation instead.</p><button class="primaryButton compactButton" onclick="startQuotationForm()">Fresh quotation</button>`}`);
      if (quotationSourceSrfs.length) filterQuotationSourceCustomers();
    }
    function filterQuotationSourceCustomers() {
      const search = invoiceText(document.getElementById("quoteSourceCustomerSearch").value);
      const select = document.getElementById("quoteSourceCustomer"), current = select.value;
      const entries = [...new Map(quotationSourceSrfs.filter(function(srf) { return invoiceText((srf.customerName || "") + " " + (srf.customerId || "")).includes(search); }).map(function(srf) { return [invoiceCustomerKey(srf), srf]; })).entries()];
      select.innerHTML = '<option value="">Select customer</option>' + entries.map(function(entry) { const srf = entry[1]; return `<option value="${escapeHtml(entry[0])}">${escapeHtml(srf.customerName || "Unknown customer")}${srf.customerId ? " · " + escapeHtml(srf.customerId) : ""}</option>`; }).join("");
      select.value = entries.some(function(entry) { return entry[0] === current; }) ? current : "";
      filterQuotationSourceSrfs();
    }
    function filterQuotationSourceSrfs() {
      const key = document.getElementById("quoteSourceCustomer").value;
      if (key !== quotationSrfCustomer) { quotationSrfSelection.clear(); quotationSrfCustomer = key; }
      const search = invoiceText(document.getElementById("quoteSourceSearch").value);
      const matches = quotationSourceSrfs.map(function(srf, index) { return {srf: srf, index: index}; }).filter(function(entry) {
        const srf = entry.srf;
        const searchable = [srf.srfNo, srf.type].concat((srf.devices || []).map(function(device) { return [device.nomenclature, device.serialNo, device.idNo].join(" "); })).join(" ");
        return key && invoiceCustomerKey(srf) === key && invoiceText(searchable).includes(search);
      });
      document.getElementById("quoteSourceCount").textContent = matches.length + " SRF(s) shown";
      document.getElementById("quoteSourceChoices").innerHTML = matches.map(function(entry) {
        const srf = entry.srf, devices = srf.devices || [];
        return `<article class="quoteSourceCard"><label class="quoteSourceTop"><input type="checkbox" name="quotationSourceSrf" value="${entry.index}" ${quotationSrfSelection.has(entry.index) ? "checked" : ""} onchange="toggleQuotationSourceSrf(this)"><strong>${escapeHtml(srf.srfNo)}</strong><span class="quoteScope">${escapeHtml(srf.type || "Scope unspecified")}</span></label><p style="color:#677287;margin:14px 0 8px">${devices.length} device(s) · No quotation</p><details><summary style="cursor:pointer;color:#6545a5;font-weight:600">Preview devices</summary><div style="max-height:180px;overflow:auto;margin-top:8px">${devices.map(function(device) { return `<div style="border-top:1px solid #e5e5ed;padding:8px 0"><strong>${escapeHtml(device.nomenclature || "Device")}</strong><div style="color:#677287;font-size:13px">${escapeHtml([device.range, device.model, device.serialNo ? "Serial: " + device.serialNo : ""].filter(Boolean).join(" · "))}</div></div>`; }).join("") || "No device details available."}</div></details></article>`;
      }).join("") || `<p style="padding:28px;color:#677287">${key ? "No eligible SRFs match your search for this customer." : "Select a customer to see their eligible SRFs."}</p>`;
      updateQuotationSourceSelection();
    }
    function toggleQuotationSourceSrf(input) {
      const index = Number(input.value);
      if (input.checked) quotationSrfSelection.add(index); else quotationSrfSelection.delete(index);
      updateQuotationSourceSelection();
    }
    function selectVisibleQuotationSrfs() {
      document.querySelectorAll('input[name="quotationSourceSrf"]').forEach(function(input) { input.checked = true; quotationSrfSelection.add(Number(input.value)); });
      updateQuotationSourceSelection();
    }
    function updateQuotationSourceSelection() {
      const selected = [...quotationSrfSelection].map(function(index) { return quotationSourceSrfs[index]; });
      document.getElementById("quoteSourceContinue").disabled = !selected.length;
      document.getElementById("quoteSourceSummary").textContent = selected.length ? selected.length + " SRF(s) selected · " + selected.map(function(srf) { return srf.srfNo; }).join(", ") : "No SRFs selected";
    }
    function startSelectedSrfQuotation() {
      const selected = [...quotationSrfSelection].map(function(index) { return quotationSourceSrfs[index]; });
      if (!selected.length) { alert("Please select at least one SRF."); return; }
      if (!quotationSrfsSameCustomer(selected)) { alert("Select SRFs belonging to the same customer. Check customer IDs and names."); return; }
      startQuotationForm(selected);
    }
    function startQuotationForm(sourceSrfs) {
      const sourceSrf = sourceSrfs && sourceSrfs[0];
      activeQuotationCategory = activeQuotationCategory || "calibration";
      isEditingQuotation = false;
      selectedQuotationCustomer = null;
      currentQuotationDraft = null;
      quotationItems = [emptyQuotationItem()];

      function ready() {
        if (sourceSrf) {
          selectedQuotationCustomer = findQuotationCustomer(sourceSrf);
          currentQuotationDraft = { srfNo: sourceSrfs.map(function(srf) { return srf.srfNo; }).join(", "), srfCreatedAt: sourceSrf.createdAt, notes: sourceSrfs.map(function(srf) { return srf.specificInstructions || ""; }).filter(function(note, index, all) { return note && all.indexOf(note) === index; }).join("\n"), customerAlternateSpocName: sourceSrf.customerAlternateSpocName, customerAlternateSpocEmail: sourceSrf.customerAlternateSpocEmail, customerAlternateSpocPhone: sourceSrf.customerAlternateSpocPhone };
          quotationItems = sourceSrfs.flatMap(function(srf) { return (srf.devices || []).map(function(device) { const scope = device.scope || srf.type; return Object.assign(emptyQuotationItem(), { description: device.nomenclature || "", scope: scope === "Non-NABL" ? "Non-NABL/ISO" : (scope || ""), rangeModel: [device.range, device.model].filter(Boolean).join(" / "), quantity: device.quantity || 1, remarks: device.remarks || "" }); }); });
          if (!quotationItems.length) quotationItems = [emptyQuotationItem()];
        }
        renderQuotationForm();
      }
      if (customers.length) { ready(); return; }

      showLoading("Loading customers", "Please wait while customer records are loaded.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Customers unavailable", (response && response.message) || "Unable to load customers.", "loadQuotations()");
            return;
          }

          customers = response.customers || [];
          ready();
        })
        .withFailureHandler(function() {
          showError("Customers unavailable", "Unable to contact the server.", "loadQuotations()");
        })
        .getCustomers(getSessionToken());
    }

    function getQuotationCustomerSearchValue() {
      return selectedQuotationCustomer ? customerOptionLabel(selectedQuotationCustomer) : "";
    }

    function handleQuotationCustomerInput() {
      const input = document.getElementById("quotationCustomerSearch");
      const customer = findCustomerByText(input.value);
      selectedQuotationCustomer = customer;
      fillQuotationCustomerFields(customer);
      quotationItems.forEach(function(item, index) { updateQuotationPriceHistory(index); });
    }

    function fillQuotationCustomerFields(customer) {
      const fields = {
        quotationCustomerId: customer && customer.id,
        quotationCustomerAddress: customer && customer.address,
        quotationCustomerSpocName: customer && customer.spocName,
        quotationCustomerSpocEmail: customer && (customer.spocEmail || customer.email),
        quotationCustomerSpocPhone: customer && (customer.spocPhone || customer.phone),
        quotationCustomerAlternateSpocName: customer && customer.alternateSpocName,
        quotationCustomerAlternateSpocEmail: customer && (customer.alternateSpocEmail || customer.altEmail),
        quotationCustomerAlternateSpocPhone: customer && (customer.alternateSpocPhone || customer.altPhone)
      };

      Object.keys(fields).forEach(function(id) {
        const element = document.getElementById(id);

        if (element) {
          element.value = fields[id] || "";
        }
      });

      const details = document.getElementById("quotationCustomerDetails");
      if (details) {
        const preferred = [
          ["Contact Person", customer && customer.contactPerson],
          ["GSTIN", customer && customer.gstin],
          ["Billing Address", customer && customer.billingAddress],
          ["Service / Delivery Address", customer && customer.serviceAddress],
          ["City", customer && customer.city],
          ["State", customer && customer.state],
          ["Pincode", customer && customer.pincode]
        ].filter(function(field) { return field[1]; });
        const coreLabels = ["cust id", "customer id", "id", "cust name", "customer name", "name", "cust ph no", "customer phone", "phone", "cust email", "customer email", "email", "cust alt ph no", "alt phone", "cust alt email", "alt email", "cust address", "customer address", "address", "billing address", "contact person", "gstin", "gst no", "service address", "site address", "city", "state", "pincode", "pin code"];
        const supplemental = customer && Array.isArray(customer.additionalFields)
          ? customer.additionalFields.filter(function(field) {
              return field.value && coreLabels.indexOf(normalizeText(field.label).replace(/_/g, " ")) === -1;
            }).map(function(field) { return [field.label, field.value]; })
          : [];
        const visibleFields = preferred.concat(supplemental);
        details.innerHTML = visibleFields.length
          ? visibleFields.map(function(field) { return `<div class="reviewField"><span>${escapeHtml(field[0])}</span><strong>${escapeHtml(field[1])}</strong></div>`; }).join("")
          : `<p class="mutedText">Select a customer to view the latest customer information from the Customers sheet.</p>`;
      }
    }

    function checkedQuotationValue(name) {
      const input = document.querySelector('input[name="' + name + '"]:checked');
      return input ? input.value : "";
    }

    function checkedQuotationValues(name) {
      return Array.from(document.querySelectorAll('input[name="' + name + '"]:checked')).map(function(input) {
        return input.value;
      });
    }

    function renderQuotationChoiceGroup(name, options, selected, multiple) {
      const selectedValues = Array.isArray(selected)
        ? selected
        : String(selected || "").split(",").map(function(value) { return value.trim(); }).filter(Boolean);
      return `<div class="choiceGrid">${options.map(function(option) {
        return `<label class="choiceCard"><input type="${multiple ? "checkbox" : "radio"}" name="${name}" value="${escapeHtml(option)}" ${selectedValues.indexOf(option) !== -1 ? "checked" : ""}><span>${escapeHtml(option)}</span></label>`;
      }).join("")}</div>`;
    }

    function renderQuotationChargeInputs() {
      const selectedCharges = normalizeQuotationCharges(currentQuotationDraft && currentQuotationDraft.charges);
      return QUOTATION_CHARGE_OPTIONS.map(function(type, index) {
        const selected = selectedCharges.find(function(charge) { return charge.type === type; });
        return `<div class="chargeRow"><label class="chargeToggle"><input id="quotationChargeCheck_${index}" type="checkbox" ${selected ? "checked" : ""} onchange="toggleQuotationCharge(${index}); updateQuotationDiscountSummary();"><span>${escapeHtml(type)}</span></label><label>Qty<input id="quotationChargeQty_${index}" type="number" min="1" step="1" value="${selected ? selected.quantity : 1}" ${selected ? "required" : "disabled"} oninput="updateQuotationDiscountSummary()"></label><div class="chargeAmountWrap"><span>Rs</span><input id="quotationChargeAmount_${index}" type="text" inputmode="decimal" pattern="[0-9]+([.][0-9]{1,2})?" aria-label="${escapeHtml(type)} unit charge" placeholder="0.00" value="${selected ? escapeHtml(selected.unitPrice) : ""}" ${selected ? "required" : "disabled"} oninput="sanitizeCurrencyInput(this); updateQuotationDiscountSummary();"></div></div>`;
      }).join("");
    }

    function sanitizeCurrencyInput(input) {
      let value = String(input && input.value || "").replace(/[^0-9.]/g, "");
      const firstDot = value.indexOf(".");
      if (firstDot !== -1) value = value.slice(0, firstDot + 1) + value.slice(firstDot + 1).replace(/\./g, "").slice(0, 2);
      if (input) input.value = value;
    }

    function toggleQuotationCharge(index) {
      const checked = document.getElementById("quotationChargeCheck_" + index).checked;
      const amount = document.getElementById("quotationChargeAmount_" + index);
      const quantity = document.getElementById("quotationChargeQty_" + index);
      quantity.disabled = !checked;
      quantity.required = checked;
      amount.disabled = !checked;
      amount.required = checked;
      if (!checked) amount.value = "";
      if (checked) amount.focus();
    }

    function collectQuotationCharges() {
      return normalizeQuotationCharges(QUOTATION_CHARGE_OPTIONS.map(function(type, index) {
        return {
          type: type,
          quantity: Number(formValue("quotationChargeQty_" + index)),
          unitPrice: document.getElementById("quotationChargeCheck_" + index) && document.getElementById("quotationChargeCheck_" + index).checked
            ? Number(formValue("quotationChargeAmount_" + index)) : 0
        };
      }));
    }

    function renderQuotationInstrumentOptions() {
      return quotationInstrumentCatalog.map(function(instrument) {
        const details = [instrument.scope, instrument.rangeModel].filter(Boolean).join(" · ");
        return `<option value="${escapeHtml(instrument.name)}" label="${escapeHtml(details)}"></option>`;
      }).join("");
    }

    function findQuotationCatalogInstrument(value) {
      const key = normalizeKey(value);
      if (!key) return null;
      return quotationInstrumentCatalog.find(function(item) {
        return normalizeKey(item.name) === key;
      }) || null;
    }

    function quotationInstrumentLabel(item) {
      return [item.description, item.instrumentRemarks].map(function(value) { return String(value || "").trim(); }).filter(Boolean).join(" ");
    }

    function quotationInstrumentPdfLabel(item) {
      const description = String(item && item.description || "").trim();
      const remarks = String(item && item.instrumentRemarks || "").trim();
      return description + (remarks ? " (" + remarks + ")" : "");
    }

    function updateQuotationInstrumentLabel(index) {
      const prefix = "quote_item_" + index;
      const label = document.getElementById(prefix + "_fullName");
      if (label) label.textContent = quotationInstrumentLabel({
        description: formValue(prefix + (formValue(prefix + "_instrumentMode") === "new" ? "_description" : "_instrumentSearch")),
        instrumentRemarks: formValue(prefix + "_instrumentRemarks")
      });
    }

    function validateQuotationInstrumentSelection(index, focusInvalid) {
      const searchInput = document.getElementById("quote_item_" + index + "_instrumentSearch");
      if (!searchInput || searchInput.disabled) return true;
      updateQuotationInstrumentLabel(index);
      const instrument = findQuotationCatalogInstrument(searchInput.value);
      const addButton = document.getElementById("quote_item_" + index + "_addInstrument");
      if (addButton) addButton.classList.toggle("isHidden", !String(searchInput.value || "").trim() || Boolean(instrument));
      searchInput.setCustomValidity(instrument ? "" : "Select an instrument from the catalog or click + New to add an item description.");
      if (!instrument && focusInvalid) {
        searchInput.reportValidity();
        searchInput.focus();
      }
      return Boolean(instrument);
    }

    function setQuotationInstrumentMode(index, mode) {
      const modeInput = document.getElementById("quote_item_" + index + "_instrumentMode");
      const searchInput = document.getElementById("quote_item_" + index + "_instrumentSearch");
      const newWrap = document.getElementById("quote_item_" + index + "_newInstrumentWrap");
      const descriptionInput = document.getElementById("quote_item_" + index + "_description");
      const isNew = mode === "new";
      if (modeInput) modeInput.value = isNew ? "new" : "catalog";
      if (searchInput) {
        searchInput.disabled = isNew;
        searchInput.required = !isNew;
        searchInput.setCustomValidity("");
      }
      if (newWrap) newWrap.classList.toggle("isHidden", !isNew);
      if (descriptionInput) {
        descriptionInput.disabled = !isNew;
        descriptionInput.required = isNew;
      }
    }

    function showNewQuotationInstrument(index) {
      const searchInput = document.getElementById("quote_item_" + index + "_instrumentSearch");
      const descriptionInput = document.getElementById("quote_item_" + index + "_description");
      const typedValue = String(searchInput && searchInput.value || "").trim().toUpperCase();
      setQuotationInstrumentMode(index, "new");
      if (descriptionInput) {
        if (!descriptionInput.value) descriptionInput.value = typedValue;
        descriptionInput.focus();
        updateQuotationInstrumentLabel(index);
      }
    }

    function useQuotationInstrumentCatalog(index) {
      const searchInput = document.getElementById("quote_item_" + index + "_instrumentSearch");
      setQuotationInstrumentMode(index, "catalog");
      if (searchInput) {
        searchInput.value = "";
        validateQuotationInstrumentSelection(index, false);
        searchInput.focus();
      }
    }

    function applyQuotationInstrumentSelection(index) {
      const searchInput = document.getElementById("quote_item_" + index + "_instrumentSearch");
      if (!searchInput) return;
      updateQuotationInstrumentLabel(index);
      const instrument = findQuotationCatalogInstrument(searchInput.value);

      if (!instrument) {
        validateQuotationInstrumentSelection(index, false);
        return;
      }
      searchInput.value = instrument.name;
      updateQuotationInstrumentLabel(index);
      searchInput.setCustomValidity("");
      const typeInput = document.getElementById("quote_item_" + index + "_quotationType");
      const scopeInput = document.getElementById("quote_item_" + index + "_scope");
      const rangeInput = document.getElementById("quote_item_" + index + "_rangeModel");
      if (typeInput && instrument.quotationType && Array.from(typeInput.options).some(function(option) { return option.value === instrument.quotationType; })) typeInput.value = instrument.quotationType;
      if (scopeInput && instrument.scope) scopeInput.value = instrument.scope;
      if (rangeInput && instrument.rangeModel) rangeInput.value = instrument.rangeModel;
    }

    function quotationHistoryKey(value) {
      return String(value || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
    }

    function quotationPriceHistoryText(customer, description) {
      if (!customer) return "Select a customer to see previous unit prices.";
      const itemKey = quotationHistoryKey(description);
      if (!itemKey) return "Select or enter an item to see this customer's previous unit prices.";
      const customerId = quotationHistoryKey(customer.id);
      const customerName = quotationHistoryKey(customer.name);
      const matches = [];
      quotationRecords.forEach(function(record) {
        // IDs are authoritative. Name fallback is only for legacy records without an ID.
        const recordId = quotationHistoryKey(record.customerId);
        const sameCustomer = customerId && recordId ? customerId === recordId
          : customerName && customerName === quotationHistoryKey(record.customerName);
        if (!sameCustomer || !record.quotationNo || (currentQuotationDraft && record.quotationNo === currentQuotationDraft.quotationNo)) return;
        normalizeQuotationItems(record).forEach(function(item) {
          if (quotationHistoryKey(item.description) !== itemKey || !Number.isFinite(item.unitPrice)) return;
          matches.push({record: record, item: item});
        });
      });
      const heading = customer.name + " — " + description;
      if (!matches.length) return heading + "\nNo previous quotation found for this customer and item. This appears to be the first quote (excluding the current quotation).";
      matches.sort(function(a, b) { return (Date.parse(b.record.createdAt) || 0) - (Date.parse(a.record.createdAt) || 0); });
      return heading + "\nPrevious unit prices · newest first · before discount and GST\n" + matches.map(function(match) {
        const record = match.record, item = match.item;
        const date = Number.isFinite(Date.parse(record.createdAt)) ? formatDateOnly(record.createdAt) : "Date unavailable";
        const details = [item.instrumentRemarks, item.quotationType, item.scope, item.rangeModel].filter(Boolean).join(" · ");
        return date + " | " + record.quotationNo + " | Rs " + formatCurrency(item.unitPrice) + " / " + item.unitType + (details ? "\n" + details : "");
      }).join("\n\n");
    }

    function updateQuotationPriceHistory(index) {
      const description = formValue("quote_item_" + index + (formValue("quote_item_" + index + "_instrumentMode") === "new" ? "_description" : "_instrumentSearch"));
      const text = quotationPriceHistoryText(selectedQuotationCustomer, description);
      const tooltip = document.getElementById("quote_item_" + index + "_priceHistory");
      const input = document.getElementById("quote_item_" + index + "_unitPrice");
      if (tooltip) tooltip.textContent = text;
      if (input) input.title = text;
    }

    function renderQuotationItemInputs() {
      const quotationTypeOptions = quotationTypeOptionsForCategory();
      return quotationItems.map(function(item, index) {
        const catalogInstrument = findQuotationCatalogInstrument(item.description);
        const useNewDescription = Boolean(item.description && !catalogInstrument);
        return `
          <div class="quotationItemRow">
            <div class="quotationItemIndex">${index + 1}</div>
            <label class="field" for="quote_item_${index}_quotationType">Quotation Type <span class="requiredMark">*</span><select id="quote_item_${index}_quotationType" required><option value="">Select type</option>${quotationTypeOptions.map(function(type) { return `<option value="${escapeHtml(type)}" ${selectedAttr(item.quotationType, type)}>${escapeHtml(type)}</option>`; }).join("")}</select></label>
            <label class="field" for="quote_item_${index}_instrumentSearch">Instrument / Item <span class="requiredMark">*</span>
              <input id="quote_item_${index}_instrumentMode" type="hidden" value="${useNewDescription ? "new" : "catalog"}">
              <span class="quotationInstrumentChooser">
                <input id="quote_item_${index}_instrumentSearch" type="text" list="quotationInstrumentOptions" autocomplete="off" placeholder="Search catalog; type a new name if missing" value="${catalogInstrument ? escapeHtml(catalogInstrument.name) : ""}" ${useNewDescription ? "disabled" : "required"} oninput="validateQuotationInstrumentSelection(${index}, false); updateQuotationPriceHistory(${index})" onchange="applyQuotationInstrumentSelection(${index})" onblur="applyQuotationInstrumentSelection(${index})">
                <button id="quote_item_${index}_addInstrument" class="quotationInstrumentAction isHidden" type="button" title="Add this item description to the Instruments Catalog" onclick="showNewQuotationInstrument(${index})">+ New</button>
              </span>
              <span id="quote_item_${index}_newInstrumentWrap" class="quotationNewInstrument ${useNewDescription ? "" : "isHidden"}">
                <textarea id="quote_item_${index}_description" rows="2" style="min-height:54px;resize:vertical" placeholder="New item description" oninput="updateQuotationInstrumentLabel(${index}); updateQuotationPriceHistory(${index})" ${useNewDescription ? "required" : "disabled"} onblur="this.value=String(this.value||'').trim().toUpperCase(); updateQuotationInstrumentLabel(${index})">${useNewDescription ? escapeHtml(item.description || "") : ""}</textarea>
                <button class="quotationInstrumentAction" type="button" title="Return to catalog search" onclick="useQuotationInstrumentCatalog(${index})">Catalog</button>
              </span>
              <span id="quote_item_${index}_fullName" style="white-space:normal;overflow-wrap:anywhere;font-weight:500">${escapeHtml(quotationInstrumentLabel(item))}</span>
            </label>
            <label class="field" for="quote_item_${index}_instrumentRemarks">Instrument Remarks<input id="quote_item_${index}_instrumentRemarks" type="text" placeholder="e.g. 7 ltrs" value="${escapeHtml(item.instrumentRemarks || "")}" oninput="updateQuotationInstrumentLabel(${index})"></label>
            <label class="field" for="quote_item_${index}_scope">Scope <span class="requiredMark">*</span><select id="quote_item_${index}_scope" required><option value="">Select scope</option><option value="NABL" ${selectedAttr(item.scope, "NABL")}>NABL</option><option value="Non-NABL/ISO" ${selectedAttr(item.scope, "Non-NABL/ISO")}>Non-NABL/ISO</option></select></label>
            <label class="field" for="quote_item_${index}_rangeModel">Range / Model<input id="quote_item_${index}_rangeModel" type="text" value="${escapeHtml(item.rangeModel || "")}"></label>
            <label class="field" for="quote_item_${index}_quantity">Qty <span class="requiredMark">*</span><input id="quote_item_${index}_quantity" type="number" min="1" step="1" oninput="updateQuotationItemTotal(${index}); updateQuotationDiscountSummary();" value="${escapeHtml(item.quantity || 1)}" required></label>
            <label class="field" for="quote_item_${index}_unitType">Unit Type <span class="requiredMark">*</span><select id="quote_item_${index}_unitType" required>${QUOTATION_UNIT_TYPE_OPTIONS.map(function(unitType) { return `<option value="${escapeHtml(unitType)}" ${selectedAttr(item.unitType || "Nos", unitType)}>${escapeHtml(unitType)}</option>`; }).join("")}</select></label>
            <label class="field" for="quote_item_${index}_unitPrice"><span>Unit Price <span class="requiredMark">*</span> <span class="quotationPriceHistory" onmouseenter="updateQuotationPriceHistory(${index})"><button type="button" aria-label="Previous unit prices for this customer and item" aria-describedby="quote_item_${index}_priceHistory" onfocus="updateQuotationPriceHistory(${index})" onclick="updateQuotationPriceHistory(${index})">i</button><span role="tooltip" class="quotationPriceTooltip" id="quote_item_${index}_priceHistory">${escapeHtml(quotationPriceHistoryText(selectedQuotationCustomer, item.description))}</span></span></span><input onmouseenter="updateQuotationPriceHistory(${index})" onfocus="updateQuotationPriceHistory(${index})" aria-describedby="quote_item_${index}_priceHistory" id="quote_item_${index}_unitPrice" type="number" min="0" step="0.01" oninput="updateQuotationItemTotal(${index}); updateQuotationDiscountSummary();" value="${escapeHtml(item.unitPrice || "")}" required></label>
            <label class="field" for="quote_item_${index}_discountPercent">Discount <select id="quote_item_${index}_discountType" aria-label="Discount type" onchange="document.getElementById('quote_item_${index}_discountPercent').max=this.value==='amount'?quotationItemGrossTotal({quantity:formValue('quote_item_${index}_quantity'),unitPrice:formValue('quote_item_${index}_unitPrice')}):100;updateQuotationItemTotal(${index});updateQuotationDiscountSummary()"><option value="percent" ${item.discountType!=='amount'?'selected':''}>%</option><option value="amount" ${item.discountType==='amount'?'selected':''}>Rs (line)</option></select><input id="quote_item_${index}_discountPercent" type="number" min="0" max="${item.discountType==='amount'?quotationItemGrossTotal(item):100}" step="0.01" oninput="updateQuotationItemTotal(${index}); updateQuotationDiscountSummary();" value="${escapeHtml((item.discountType === "amount" ? item.discountValue : item.discountPercent) || "")}"></label>
            <label class="field" for="quote_item_${index}_total">Total<input id="quote_item_${index}_total" type="text" value="${escapeHtml(formatCurrency(quotationItemTotal(item)))}" readonly></label>
            <label class="field" for="quote_item_${index}_remarks">Remarks<input id="quote_item_${index}_remarks" type="text" value="${escapeHtml(item.remarks || "")}"></label>
            ${quotationItems.length > 1 ? `<button class="secondaryButton compactButton" type="button" onclick="removeQuotationItem(${index})">Remove</button>` : `<span></span>`}
          </div>
        `;
      }).join("");
    }

    function focusEntrySection(formId, selector) {
      const section = document.getElementById(formId).querySelector(selector);
      if (!section) return;
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
      section.scrollIntoView({ behavior: "instant", block: "start" });
    }

    function renderQuotationForm() {
      const categoryTitle = activeQuotationCategory === "sales" ? "Sales Quotation" : "Calibration Quotation";
      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${isEditingQuotation ? "Edit" : "Add"} ${escapeHtml(categoryTitle)}</h2>
            <p>Select the customer, quotation type, and commercial terms, then add line items.</p>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="renderQuotationList()">
            Back
          </button>
        </div>

        ${currentQuotationDraft && currentQuotationDraft.srfNo ? renderWorkflowBanner("quotation", "Quotation against SRF " + currentQuotationDraft.srfNo, "Customer and instrument details were copied from the SRF. Review the details and enter prices before saving.") : renderWorkflowBanner("quotation", "Quotation entry", "Capture customer and pricing details here. SRF technical fields are completed later from the generated draft.")}

        <form id="quotationForm" onsubmit="event.preventDefault(); previewQuotation();">
          <nav class="entryGuide" aria-label="Form sections"><p>Fields marked <span class="requiredMark">*</span> are required. Review your details before saving.</p><button type="button" onclick="focusEntrySection('quotationForm', '.quotationSectionCustomer')">Customer</button><button type="button" onclick="focusEntrySection('quotationForm', '.quotationSectionItems')">Items</button><button type="button" onclick="focusEntrySection('quotationForm', '.quotationSectionCharges')">Terms</button><button type="button" onclick="focusEntrySection('quotationForm', '.quotationSummaryFields')">Summary</button></nav>
          <datalist id="quotationCustomerOptions">
            ${renderCustomerOptions()}
          </datalist>
          <datalist id="quotationInstrumentOptions">
            ${renderQuotationInstrumentOptions()}
          </datalist>

          <header class="quotationFormBrand">
            <img src="${escapeHtml(LOGO_URL)}" alt="BLR logo">
            <div><h3>${escapeHtml(COMPANY_INFO.name || APP_NAME)}</h3><p>${escapeHtml(COMPANY_INFO.address || "")}</p><p>${escapeHtml(COMPANY_INFO.quotationContact || COMPANY_INFO.contact || "")}</p></div>
          </header>
          <div class="quotationFormTitle">Quotation Form${currentQuotationDraft && currentQuotationDraft.quotationNo ? " · " + escapeHtml(currentQuotationDraft.quotationNo) : ""}</div>
          <div class="formGrid">
            <section class="deviceEditor fullSpan quotationSection quotationSectionCustomer">
              <h3>Customer Information</h3>
              <div class="quotationCustomerGrid">
                <label class="field" for="quotationCustomerSearch"><span class="customerLookupLabel"><span>Customer Name <span class="requiredMark">*</span></span><button class="inlineTextButton" type="button" onclick="openCustomerOnboardingFromQuotation()">Onboard Customer</button></span><input id="quotationCustomerSearch" type="text" list="quotationCustomerOptions" placeholder="Search customer name or ID" autocomplete="off" oninput="handleQuotationCustomerInput()" value="${escapeHtml(getQuotationCustomerSearchValue())}" ${currentQuotationDraft && currentQuotationDraft.srfNo && !isEditingQuotation ? "readonly" : ""} required></label>
                <label class="field" for="quotationCustomerId"><span>Customer ID</span><input id="quotationCustomerId" type="text" readonly></label>
                <label class="field" for="quotationCustomerAddress"><span>Customer Address</span><textarea id="quotationCustomerAddress" readonly></textarea></label>
                <label class="field" for="quotationCustomerSpocName"><span>SPOC Name</span><input id="quotationCustomerSpocName" type="text" readonly></label>
                <label class="field" for="quotationCustomerSpocEmail"><span>SPOC Email</span><input id="quotationCustomerSpocEmail" type="text" readonly></label>
                <label class="field" for="quotationCustomerSpocPhone"><span>SPOC Ph No</span><input id="quotationCustomerSpocPhone" type="text" readonly></label>
                <label class="field" for="quotationCustomerAlternateSpocName"><span class="fieldLabelWithAction"><span>Alternate SPOC Name</span><button class="inlineEditButton" type="button" title="Edit alternate SPOC" aria-label="Edit alternate SPOC" onclick="toggleAlternateSpocEdit('quotation')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button></span><input id="quotationCustomerAlternateSpocName" type="text" readonly></label>
                <label class="field" for="quotationCustomerAlternateSpocEmail"><span>Alternate SPOC Email</span><input id="quotationCustomerAlternateSpocEmail" type="text" readonly></label>
                <label class="field" for="quotationCustomerAlternateSpocPhone"><span>Alternate SPOC Ph No</span><input id="quotationCustomerAlternateSpocPhone" type="text" readonly></label>
              </div>
            </section>

            <section class="deviceEditor quotationSection quotationSectionItems">
              <div class="deviceHeader">
                <h3>Quotation Items</h3>
              </div>
              <div class="deviceGrid">
                ${renderQuotationItemInputs()}
              </div>
              <div class="quotationAddItemRow">
                <button class="secondaryButton compactButton" type="button" onclick="addQuotationItem()">Add item</button>
              </div>
            </section>

            <div class="quotationCommercialGrid">
              <section class="quotationSection quotationSectionCharges quotationCompactSection">
                <div class="quotationCompactHeader"><span class="quotationCompactIcon">SC</span><div><h3>Standard Charges</h3><p>Quantity × charge per unit; select when applicable</p></div></div>
                ${renderQuotationChargeInputs()}
              </section>
              <section class="quotationSection quotationSectionValidity quotationCompactSection">
                <div class="quotationCompactHeader"><span class="quotationCompactIcon">QV</span><div><h3>Quotation Validity <span class="requiredMark">*</span></h3><p>How long this offer remains valid</p></div></div>
                ${renderQuotationChoiceGroup("quotationValidity", QUOTATION_VALIDITY_OPTIONS, currentQuotationDraft && currentQuotationDraft.validity)}
              </section>
              <section class="quotationSection quotationSectionPayment quotationCompactSection">
                <div class="quotationCompactHeader"><span class="quotationCompactIcon">PT</span><div><h3>Payment Terms <span class="requiredMark">*</span></h3><p>Choose the applicable payment cycle</p></div></div>
                ${renderQuotationChoiceGroup("quotationPaymentTerms", QUOTATION_PAYMENT_TERM_OPTIONS, currentQuotationDraft && currentQuotationDraft.paymentTerms || "30 days from invoice date")}
              </section>
            </div>

            <section class="quotationSection fullSpan"><h3>Quotation Summary</h3><div class="quotationSummaryFields">
            <label class="field" for="quotationItemCount">Items / Total Quantity<input id="quotationItemCount" type="text" readonly></label>
            <label class="field" for="quotationDiscountPercent">
              Overall Discount %
              <input id="quotationDiscountPercent" type="number" min="0" max="100" step="0.01" value="${escapeHtml(currentQuotationDraft && !quotationItems.some(function(item) { return quotationItemDiscountAmount(item) > 0; }) && currentQuotationDraft.discountPercent || '')}" oninput="updateQuotationDiscountSummary()">
              <small id="quotationDiscountHelp">Use either this overall discount or individual item discounts.</small>
            </label>

            <label class="field" for="quotationDiscountAmount">
              Discount Amount in Rs
              <input id="quotationDiscountAmount" type="text" readonly>
            </label>

            <label class="field" for="quotationTaxableTotal">
              Taxable Total incl. Charges in Rs
              <input id="quotationTaxableTotal" type="text" readonly>
            </label>

            <label class="field" for="quotationGstAmount">
              GST Amount in Rs
              <input id="quotationGstAmount" type="text" readonly>
            </label>

            <label class="field" for="quotationGrandTotal">
              Grand Total in Rs
              <input id="quotationGrandTotal" type="text" readonly><span><input id="quotationRoundOff" type="checkbox" ${currentQuotationDraft && currentQuotationDraft.roundOffEnabled ? "checked" : ""} onchange="updateQuotationDiscountSummary()"> Round off to nearest rupee</span><small id="quotationRoundOffAmount"></small>
            </label>

            </div></section>
            <section class="quotationSection quotationSectionNotes fullSpan"><h3>Special Instructions</h3>
            <label class="field fullSpan" for="quotationNotes">
              Notes / Remarks
              <textarea id="quotationNotes">${escapeHtml(currentQuotationDraft && currentQuotationDraft.notes || "")}</textarea>
            </label></section>
          </div>

          <div class="formActions">
            <button class="primaryButton compactButton" type="submit">
              Preview Quotation
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="renderQuotationList()">
              Cancel
            </button>
          </div>

          <div id="formStatus" class="status" role="status" aria-live="polite"></div>
        </form>
      `);

      fillQuotationCustomerFields(selectedQuotationCustomer);
      if (currentQuotationDraft) ['Name','Email','Phone'].forEach(suffix=>{
        const input=document.getElementById('quotationCustomerAlternateSpoc'+suffix);
        if(input && currentQuotationDraft['customerAlternateSpoc'+suffix]!=null) input.value=currentQuotationDraft['customerAlternateSpoc'+suffix];
      });
      quotationItems.forEach(function(item, index) {
        updateQuotationItemTotal(index);
        if (formValue("quote_item_" + index + "_instrumentMode") === "catalog") validateQuotationInstrumentSelection(index, false);
      });
      updateQuotationDiscountSummary();
      document.getElementById("quotationCustomerSearch").focus();
    }

    function toggleAlternateSpocEdit(context) {
      const prefix = context === "srf" ? "customerAlternateSpoc" : "quotationCustomerAlternateSpoc";
      const fields = ["Name", "Email", "Phone"].map(function(suffix) { return document.getElementById(prefix + suffix); }).filter(Boolean);
      const makeEditable = fields.some(function(field) { return field.readOnly; });
      fields.forEach(function(field) {
        field.readOnly = !makeEditable;
        field.classList.toggle("isEditable", makeEditable);
      });
      if (makeEditable && fields[0]) fields[0].focus();
    }

    function collectQuotationItemInputs() {
      return quotationItems.map(function(item, index) {
        const instrumentMode = formValue("quote_item_" + index + "_instrumentMode");
        const catalogInstrument = instrumentMode === "catalog"
          ? findQuotationCatalogInstrument(formValue("quote_item_" + index + "_instrumentSearch"))
          : null;
        return {
          quotationType: formValue("quote_item_" + index + "_quotationType"),
          description: (instrumentMode === "new"
            ? formValue("quote_item_" + index + "_description")
            : catalogInstrument && catalogInstrument.name || "").toUpperCase(),
          instrumentRemarks: formValue("quote_item_" + index + "_instrumentRemarks"),
          scope: formValue("quote_item_" + index + "_scope"),
          rangeModel: formValue("quote_item_" + index + "_rangeModel"),
          quantity: Number(formValue("quote_item_" + index + "_quantity")),
          unitType: formValue("quote_item_" + index + "_unitType"),
          unitPrice: Number(formValue("quote_item_" + index + "_unitPrice")),
          discountType: formValue("quote_item_" + index + "_discountType"),
          discountValue: Number(formValue("quote_item_" + index + "_discountPercent")),
          discountPercent: formValue("quote_item_" + index + "_discountType") === 'amount' ? 0 : normalizeDiscountPercent(formValue("quote_item_" + index + "_discountPercent")),
          remarks: formValue("quote_item_" + index + "_remarks")
        };
      }).map(function(item) {
        item.total = quotationItemTotal(item);
        return item;
      });
    }

    function updateQuotationItemTotal(index) {
      const quantity = Number(formValue("quote_item_" + index + "_quantity"));
      const unitPrice = Number(formValue("quote_item_" + index + "_unitPrice"));
      const discountPercent = normalizeDiscountPercent(formValue("quote_item_" + index + "_discountPercent"));
      const total = quotationItemTotal({
        quantity: quantity,
        unitPrice: unitPrice,
        discountPercent: discountPercent,
        discountType: formValue("quote_item_" + index + "_discountType"),
        discountValue: Number(formValue("quote_item_" + index + "_discountPercent"))
      });
      const discountInput=document.getElementById("quote_item_"+index+"_discountPercent");
      if(discountInput) discountInput.max=formValue("quote_item_"+index+"_discountType")==='amount'?quotationItemGrossTotal({quantity,unitPrice}):100;
      const totalInput = document.getElementById("quote_item_" + index + "_total");

      if (totalInput) {
        totalInput.value = formatCurrency(total);
      }
    }

    function updateQuotationDiscountSummary() {
      const overallDiscountInput = document.getElementById("quotationDiscountPercent");
      const discountAmountInput = document.getElementById("quotationDiscountAmount");
      const taxableTotalInput = document.getElementById("quotationTaxableTotal");
      const gstAmountInput = document.getElementById("quotationGstAmount");
      const grandTotalInput = document.getElementById("quotationGrandTotal");

      if (!discountAmountInput || !taxableTotalInput || !gstAmountInput || !grandTotalInput) {
        return;
      }

      const items = collectQuotationItemInputs();
      const hasIndividualDiscounts = items.some(function(item) { return quotationItemDiscountAmount(item) > 0; });
      if (hasIndividualDiscounts) overallDiscountInput.value = "";
      overallDiscountInput.disabled = hasIndividualDiscounts;
      overallDiscountInput.closest("label").style.opacity = hasIndividualDiscounts ? ".55" : "";
      overallDiscountInput.title = hasIndividualDiscounts ? "Remove all individual item discounts to enable the overall discount." : "";
      const overallDiscount = hasIndividualDiscounts ? 0 : normalizeDiscountPercent(overallDiscountInput.value);
      const hasOverallDiscount = overallDiscount > 0;
      items.forEach(function(item, index) {
        const valueInput = document.getElementById("quote_item_" + index + "_discountPercent");
        const typeInput = document.getElementById("quote_item_" + index + "_discountType");
        if (valueInput) valueInput.disabled = hasOverallDiscount;
        if (typeInput) typeInput.disabled = hasOverallDiscount;
        if (valueInput && valueInput.closest("label")) valueInput.closest("label").style.opacity = hasOverallDiscount ? ".55" : "";
      });
      const totals = quotationTotals(items, overallDiscount, collectQuotationCharges(), !!(document.getElementById("quotationRoundOff") || {}).checked);

      document.getElementById("quotationItemCount").value = items.length + " items / " + quotationQuantityCount({items: items});
      discountAmountInput.value = formatCurrency(totals.discountAmount);
      taxableTotalInput.value = formatCurrency(totals.taxableTotal);
      gstAmountInput.value = formatCurrency(totals.gstAmount);
      grandTotalInput.value = formatCurrency(totals.grandTotal);
      document.getElementById("quotationRoundOffAmount").textContent="Round off: Rs " + formatCurrency(totals.roundOff);
    }

    function preserveQuotationFormState() {
      const customerText = formValue("quotationCustomerSearch");
      selectedQuotationCustomer = findCustomerByText(customerText) || selectedQuotationCustomer;
      quotationItems = collectQuotationItemInputs();
      currentQuotationDraft = Object.assign(
        currentQuotationDraft || {},
        {
          type: uniqueValues(quotationItems, function(item) { return item.quotationType; }).join(", "),
          validity: checkedQuotationValue("quotationValidity"),
          paymentTerms: checkedQuotationValue("quotationPaymentTerms"),
          charges: collectQuotationCharges(),
          discountPercent: normalizeDiscountPercent(formValue("quotationDiscountPercent")),
          roundOffEnabled: !!(document.getElementById("quotationRoundOff") || {}).checked,
          customerAlternateSpocName: formValue("quotationCustomerAlternateSpocName"),
          customerAlternateSpocEmail: formValue("quotationCustomerAlternateSpocEmail"),
          customerAlternateSpocPhone: formValue("quotationCustomerAlternateSpocPhone"),
          notes: formValue("quotationNotes")
        }
      );
    }

    function addQuotationItem() {
      for (let index = 0; index < quotationItems.length; index += 1) {
        const mode = formValue("quote_item_" + index + "_instrumentMode");
        if (mode === "catalog" && !validateQuotationInstrumentSelection(index, true)) return;
      }
      quotationItems = collectQuotationItemInputs();
      quotationItems.push(emptyQuotationItem());
      const grid = document.querySelector(".quotationSectionItems .deviceGrid");
      if (grid) grid.innerHTML = renderQuotationItemInputs();
      updateQuotationDiscountSummary();
      const newInput = document.getElementById("quote_item_" + (quotationItems.length - 1) + "_quotationType");
      if (newInput) newInput.focus({ preventScroll: true });
    }

    function removeQuotationItem(index) {
      if (quotationItems.length <= 1) {
        return;
      }
      quotationItems = collectQuotationItemInputs();
      quotationItems.splice(index, 1);
      const grid = document.querySelector(".quotationSectionItems .deviceGrid");
      if (grid) grid.innerHTML = renderQuotationItemInputs();
      updateQuotationDiscountSummary();
    }

    function collectQuotationForm() {
      const customerText = formValue("quotationCustomerSearch");
      selectedQuotationCustomer = selectedQuotationCustomer || findCustomerByText(customerText);

      if (!selectedQuotationCustomer) {
        setFormStatus("Select a customer from the list.", "error");
        document.getElementById("quotationCustomerSearch").focus();
        return null;
      }

      const validity = checkedQuotationValue("quotationValidity");

      if (!validity) {
        setFormStatus("Quotation Validity is required.", "error");
        document.querySelector('input[name="quotationValidity"]').focus();
        return null;
      }

      const paymentTerms = checkedQuotationValue("quotationPaymentTerms");

      if (!paymentTerms) {
        setFormStatus("Payment Terms are required.", "error");
        document.querySelector('input[name="quotationPaymentTerms"]').focus();
        return null;
      }

      const items = collectQuotationItemInputs();

      if (!items.length) {
        setFormStatus("At least one quotation item is required.", "error");
        return null;
      }

      for (let i = 0; i < items.length; i++) {
        const item = items[i];

        if (!item.quotationType) {
          setFormStatus("Item " + (i + 1) + ": Quotation Type is required.", "error");
          document.getElementById("quote_item_" + i + "_quotationType").focus();
          return null;
        }

        if (!item.description) {
          setFormStatus("Item " + (i + 1) + ": Description is required.", "error");
          document.getElementById("quote_item_" + i + "_description").focus();
          return null;
        }

        if (!item.scope) {
          setFormStatus("Item " + (i + 1) + ": Scope is required.", "error");
          document.getElementById("quote_item_" + i + "_scope").focus();
          return null;
        }

        if (!item.quantity || item.quantity <= 0) {
          setFormStatus("Item " + (i + 1) + ": Quantity must be greater than zero.", "error");
          document.getElementById("quote_item_" + i + "_quantity").focus();
          return null;
        }

        if (!item.unitPrice || item.unitPrice <= 0) {
          setFormStatus("Item " + (i + 1) + ": Unit price must be greater than zero.", "error");
          document.getElementById("quote_item_" + i + "_unitPrice").focus();
          return null;
        }
        const rawItemDiscount = Number(formValue("quote_item_" + i + "_discountPercent") || 0);
        if (!Number.isFinite(rawItemDiscount) || rawItemDiscount < 0 || rawItemDiscount > (item.discountType === "amount" ? quotationItemGrossTotal(item) : 100)) {
          setFormStatus("Item " + (i + 1) + ": Discount must be between zero and the line amount (Rs) or 100 (%).", "error");
          document.getElementById("quote_item_" + i + "_discountPercent").focus();
          return null;
        }
      }
      for (let chargeIndex = 0; chargeIndex < QUOTATION_CHARGE_OPTIONS.length; chargeIndex++) {
        const check = document.getElementById("quotationChargeCheck_" + chargeIndex);
        const amount = Number(formValue("quotationChargeAmount_" + chargeIndex));
        if (check && check.checked && (!Number.isFinite(amount) || amount <= 0)) {
          setFormStatus(QUOTATION_CHARGE_OPTIONS[chargeIndex] + ": enter an amount greater than zero.", "error");
          document.getElementById("quotationChargeAmount_" + chargeIndex).focus();
          return null;
        }
      }
      const charges = collectQuotationCharges();
      const overallDiscount = normalizeDiscountPercent(formValue("quotationDiscountPercent"));
      const hasIndividualDiscounts = items.some(function(item) { return quotationItemDiscountAmount(item) > 0; });
      if (overallDiscount > 0 && hasIndividualDiscounts) {
        setFormStatus("Use either the overall discount or individual item discounts, not both.", "error");
        return null;
      }
      const totals = quotationTotals(items, overallDiscount, charges, !!(document.getElementById("quotationRoundOff") || {}).checked);
      const type = uniqueValues(items, function(item) { return item.quotationType; }).join(", ");
      const draft = {
        quotationNo: currentQuotationDraft && currentQuotationDraft.quotationNo || "",
        createdAt: currentQuotationDraft && currentQuotationDraft.createdAt || "",
        createdBy: currentQuotationDraft && currentQuotationDraft.createdBy || "",
        type: type,
        validity: validity,
        paymentTerms: paymentTerms,
        customerName: selectedQuotationCustomer.name,
        customerId: selectedQuotationCustomer.id,
        customerPhone: formValue("quotationCustomerSpocPhone") || selectedQuotationCustomer.phone,
        customerEmail: formValue("quotationCustomerSpocEmail") || selectedQuotationCustomer.email,
        customerAltPhone: formValue("quotationCustomerAlternateSpocPhone") || selectedQuotationCustomer.altPhone,
        customerAltEmail: formValue("quotationCustomerAlternateSpocEmail") || selectedQuotationCustomer.altEmail,
        customerAddress: selectedQuotationCustomer.address,
        customerContactPerson: selectedQuotationCustomer.contactPerson,
        customerGstin: selectedQuotationCustomer.gstin,
        customerBillingAddress: selectedQuotationCustomer.billingAddress,
        customerServiceAddress: selectedQuotationCustomer.serviceAddress,
        customerSpocName: formValue("quotationCustomerSpocName"),
        customerSpocEmail: formValue("quotationCustomerSpocEmail") || selectedQuotationCustomer.email,
        customerSpocPhone: formValue("quotationCustomerSpocPhone") || selectedQuotationCustomer.phone,
        customerAlternateSpocName: formValue("quotationCustomerAlternateSpocName"),
        customerAlternateSpocEmail: formValue("quotationCustomerAlternateSpocEmail") || selectedQuotationCustomer.altEmail,
        customerAlternateSpocPhone: formValue("quotationCustomerAlternateSpocPhone") || selectedQuotationCustomer.altPhone,
        items: items,
        charges: charges,
        subTotal: totals.subTotal,
        standardChargesTotal: totals.standardChargesTotal,
        discountPercent: overallDiscount,
        discountAmount: totals.discountAmount,
        taxableTotal: totals.taxableTotal,
        gstPercent: totals.gstPercent,
        gstAmount: totals.gstAmount,
        roundOffEnabled: totals.roundOffEnabled, roundOff: totals.roundOff,
        grandTotal: totals.grandTotal,
        notes: formValue("quotationNotes"),
        status: currentQuotationDraft && currentQuotationDraft.status || "Draft",
        srfNo: currentQuotationDraft && currentQuotationDraft.srfNo || "",
        srfCreatedAt: currentQuotationDraft && currentQuotationDraft.srfCreatedAt || ""
      };

      quotationItems = items;
      return draft;
    }

    function previewQuotation() {
      const draft = collectQuotationForm();

      if (!draft) {
        return;
      }

      currentQuotationDraft = draft;
      renderQuotationReview(draft);
    }

    function quotationItemGroups(record) {
      const groups = [];
      normalizeQuotationItems(record).forEach(function(item, index) {
        const type = item.quotationType || record.type || "Calibration";
        let group = groups.find(function(entry) { return entry.type === type; });
        if (!group) {
          group = { type: type, items: [] };
          groups.push(group);
        }
        group.items.push(Object.assign({}, item, { displayIndex: index + 1 }));
      });
      return groups;
    }

    function renderQuotationItemRows(items, standardCharges, showDiscount, pdfMode) {
      return (standardCharges ? items : normalizeQuotationItems({ items: items })).map(function(item, index) {
        return `
          <tr>
            <td>${escapeHtml(item.displayIndex || index + 1)}</td>
            <td>${escapeHtml(pdfMode && !standardCharges ? quotationInstrumentPdfLabel(item) : quotationInstrumentLabel(item))}</td>
            <td>${escapeHtml(item.scope)}</td>
            <td>${escapeHtml(displayValue(item.rangeModel))}</td>
            <td>${escapeHtml(item.quantity + " " + (item.unitType || "Nos"))}</td>
            <td>Rs ${escapeHtml(formatCurrency(item.unitPrice))}</td>
            ${showDiscount ? `<td>${standardCharges ? "—" : (item.discountType === "amount" ? "Rs " + escapeHtml(formatCurrency(item.discountValue)) : escapeHtml(formatCurrency(item.discountPercent || 0)) + "%")}</td>` : ""}
            <td>Rs ${escapeHtml(formatCurrency(item.total || quotationItemTotal(item)))}</td>
          </tr>
        `;
      }).join("");
    }

    function renderQuotationGroupedTables(record, pdfMode) {
      const groups = quotationItemGroups(record);
      const showDiscount = normalizeQuotationItems(record).some(function(item) { return quotationItemDiscountAmount(item) > 0; });
      const charges = normalizeQuotationCharges(record.charges);
      if (charges.length) groups.push({type: "Standard Charges", items: charges.map(function(charge, index) {
        return {displayIndex: normalizeQuotationItems(record).length + index + 1, description: charge.type, scope: "—", rangeModel: "—", quantity: charge.quantity, unitType: "Nos", unitPrice: charge.unitPrice, total: charge.amount};
      })});
      return groups.map(function(group) {
        const groupShowsDiscount = showDiscount && group.type !== "Standard Charges";
        return `
          <section class="quotationItemGroup">
            <h3 class="quotationItemGroupTitle">${escapeHtml(group.type)}</h3>
            <div class="${pdfMode ? "" : "tableWrap"}">
              <table class="${pdfMode ? "pdfDeviceTable quotationItems" + (groupShowsDiscount ? " hasDiscount" : "") : "deviceTable"}">
                <thead><tr><th>Sl.No.</th><th>Item Description</th><th>Scope</th><th>Range / Model</th><th>Qty</th><th>Unit Price</th>${groupShowsDiscount ? "<th>Discount</th>" : ""}<th>Amount</th></tr></thead>
                <tbody>${renderQuotationItemRows(group.items, group.type === "Standard Charges", groupShowsDiscount, pdfMode)}</tbody>
              </table>
            </div>
          </section>
        `;
      }).join("");
    }

    function renderQuotationReview(record) {
      const isSubmitted = Boolean(record.quotationNo);
      const isEditingSavedQuotation = isSubmitted && isEditingQuotation;
      const totals = quotationTotals(record.items, record.discountPercent, record.charges, record.roundOffEnabled);
      const hasDiscount = totals.discountPercent > 0 && totals.discountAmount > 0;

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${isEditingSavedQuotation ? "Review Quotation Changes" : (isSubmitted ? "Quotation Generated" : "Preview Quotation")}</h2>
            <p>Review the quotation before saving. Use PDF Preview to inspect the printable format.</p>
          </div>
          <div class="panelActions">
            <button class="secondaryButton compactButton" type="button" onclick="showQuotationPdfPreviewFromDraft()">
              PDF Preview
            </button>
            ${isSubmitted && !isEditingSavedQuotation ? `
              ${renderQuotationAction(record)}
              <button class="secondaryButton compactButton" type="button" onclick="loadQuotations()">
                Back to Quotations
              </button>
            ` : `
              <button class="secondaryButton compactButton" type="button" onclick="editCurrentQuotation()">
                Edit
              </button>
              <button id="submitQuotationBtn" class="primaryButton compactButton" type="button" onclick="submitCurrentQuotation()">
                ${isEditingSavedQuotation ? "Save Changes" : "Save Quotation"}
              </button>
            `}
          </div>
        </div>

        ${renderWorkflowBanner("quotation", isSubmitted ? "Saved quotation" : "Quotation preview", isSubmitted ? "Use Generate SRF to open an editable SRF draft from these quotation details." : "Confirm the customer, item, and totals before saving this quotation.")}

        <div class="reviewGrid">
          ${renderField("Quotation No", record.quotationNo || "Draft")}
          ${renderField("Quotation Type", record.type)}
          ${renderField("Validity", record.validity || "30 Days")}
          ${renderField("Payment Terms", record.paymentTerms || "30 days from invoice date")}
          ${renderField("Customer Name", record.customerName)}
          ${renderField("Customer ID", record.customerId)}
          ${renderField("Customer Address", record.customerAddress, "fullSpan")}
          ${record.customerSpocName ? renderField("SPOC Name", record.customerSpocName) : ""}
          ${record.customerSpocEmail || record.customerEmail ? renderField("SPOC Email", record.customerSpocEmail || record.customerEmail) : ""}
          ${record.customerSpocPhone ? renderField("SPOC Ph No", record.customerSpocPhone) : ""}
          ${record.customerAlternateSpocName ? renderField("Alternate SPOC Name", record.customerAlternateSpocName) : ""}
          ${record.customerAlternateSpocEmail ? renderField("Alternate SPOC Email", record.customerAlternateSpocEmail) : ""}
          ${record.customerAlternateSpocPhone || record.customerAltPhone ? renderField("Alternate SPOC Ph No", record.customerAlternateSpocPhone || record.customerAltPhone) : ""}
        </div>

        <h3 class="pdfSectionTitle">Quotation Items by Type</h3>
        ${renderQuotationGroupedTables(record, false)}

        <div class="reviewGrid">
          ${renderField("Sub Total", "Rs " + formatCurrency(totals.subTotal + totals.standardChargesTotal))}
          ${hasDiscount ? renderField("Overall Discount (" + totals.discountPercent + "%)", "Rs " + formatCurrency(totals.discountAmount)) : ""}
          ${renderField("Taxable Total", "Rs " + formatCurrency(totals.taxableTotal))}
          ${renderField("GST (" + totals.gstPercent + "%)", "Rs " + formatCurrency(totals.gstAmount))}
          ${totals.roundOffEnabled ? renderField("Round off", "Rs " + formatCurrency(totals.roundOff)) : ""}
          ${renderField("Grand Total", "Rs " + formatCurrency(totals.grandTotal))}
          ${renderField("Notes", record.notes, "fullSpan")}
        </div>
      `);
    }

    function editCurrentQuotation() {
      const draft = currentQuotationDraft;

      if (!draft) {
        renderQuotationList();
        return;
      }

      selectedQuotationCustomer = customers.find(function(customer) {
        return customer.name === draft.customerName && customer.id === draft.customerId;
      }) || {
        name: draft.customerName,
        id: draft.customerId,
        phone: draft.customerPhone,
        email: draft.customerEmail,
        altPhone: draft.customerAltPhone,
        altEmail: draft.customerAltEmail,
        address: draft.customerAddress,
        contactPerson: draft.customerContactPerson,
        gstin: draft.customerGstin,
        billingAddress: draft.customerBillingAddress,
        serviceAddress: draft.customerServiceAddress,
        spocName: draft.customerSpocName,
        spocEmail: draft.customerSpocEmail || draft.customerEmail,
        spocPhone: draft.customerSpocPhone,
        alternateSpocName: draft.customerAlternateSpocName,
        alternateSpocEmail: draft.customerAlternateSpocEmail,
        alternateSpocPhone: draft.customerAlternateSpocPhone || draft.customerAltPhone
      };
      selectedQuotationCustomer = Object.assign({}, selectedQuotationCustomer, {
        alternateSpocName: draft.customerAlternateSpocName ?? selectedQuotationCustomer.alternateSpocName,
        alternateSpocEmail: draft.customerAlternateSpocEmail ?? selectedQuotationCustomer.alternateSpocEmail,
        alternateSpocPhone: draft.customerAlternateSpocPhone ?? selectedQuotationCustomer.alternateSpocPhone
      });
      quotationItems = normalizeQuotationItems(draft);

      if (!quotationItems.length) {
        quotationItems = [emptyQuotationItem()];
      }

      renderQuotationForm();

      document.getElementById("quotationCustomerSearch").value = customerOptionLabel(selectedQuotationCustomer);
      fillQuotationCustomerFields(selectedQuotationCustomer);
      if (currentQuotationDraft) ['Name','Email','Phone'].forEach(suffix=>{
        const input=document.getElementById('quotationCustomerAlternateSpoc'+suffix);
        if(input && currentQuotationDraft['customerAlternateSpoc'+suffix]!=null) input.value=currentQuotationDraft['customerAlternateSpoc'+suffix];
      });
    }

    function submitCurrentQuotation(previewAfterSave) {
      if (!currentQuotationDraft) {
        return;
      }

      const button = document.getElementById("submitQuotationBtn");
      if (!button || button.disabled) return;
      const updating = Boolean(currentQuotationDraft.quotationNo && isEditingQuotation);
      button.disabled = true;
      button.textContent = "Saving...";

      const runner = portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            button.disabled = false;
            button.textContent = updating ? "Save Changes" : "Save Quotation";
            alert((response && response.message) || "Unable to save quotation.");
            return;
          }

          currentQuotationDraft = response.record;
          quotationInstrumentCatalog = response.instruments || quotationInstrumentCatalog;
          if (updating) {
            quotationRecords = quotationRecords.map(function(record) {
              return record.quotationNo === response.record.quotationNo ? response.record : record;
            });
          }
          else {
            quotationRecords.unshift(response.record);
          }
          isEditingQuotation = false;
          loadDashboardMetrics();
          if (previewAfterSave === true) showQuotationPdfPreview(response.record, "submitted");
          else renderQuotationSubmitted(response.record);
        })
        .withFailureHandler(function() {
          button.disabled = false;
          button.textContent = updating ? "Save Changes" : "Save Quotation";
          alert("Unable to contact the server. Try again.");
        });

      if (updating) {
        runner.updateQuotation(currentQuotationDraft, getSessionToken());
      }
      else {
        runner.createQuotation(currentQuotationDraft, getSessionToken());
      }
    }

    function renderQuotationSubmitted(record) {
      setContent(`
        <div class="moduleDetail">
          <div>
            <div class="moduleBadge">QT</div>
            ${renderWorkflowBanner("quotation", "Quotation saved", "Generate SRF will open a pre-filled SRF form without submitting it.")}
            <h2>${escapeHtml(record.quotationNo)} generated</h2>
            <p>The quotation has been saved. Generate the SRF when the quotation is ready to move forward.</p>
            <div class="formActions" style="justify-content:center;">
              <button class="primaryButton compactButton" type="button" onclick="showQuotationPdfPreviewFromDraft()">
                PDF Preview
              </button>
              ${renderQuotationAction(record)}
              <button class="secondaryButton compactButton" type="button" onclick="loadQuotations()">
                Back to Quotations
              </button>
              <button class="secondaryButton compactButton" type="button" onclick="showQuotationForm()">
                Add Another
              </button>
            </div>
          </div>
        </div>
      `);
    }

    function showQuotationPdfPreviewFromList(index) {
      const record = quotationRecords[index];

      if (!record) {
        return;
      }

      currentQuotationDraft = record;
      showQuotationPdfPreview(record, "list");
    }

    function quotationEditableSnapshot(record) {
      const fields = ["type", "validity", "paymentTerms", "discountPercent", "roundOffEnabled", "notes",
        "customerName", "customerId", "customerPhone", "customerEmail", "customerAltPhone", "customerAltEmail",
        "customerAddress", "customerContactPerson", "customerGstin", "customerBillingAddress", "customerServiceAddress",
        "customerSpocName", "customerSpocEmail", "customerSpocPhone", "customerAlternateSpocName", "customerAlternateSpocEmail", "customerAlternateSpocPhone"];
      return JSON.stringify([fields.map(function(key) { return String(record[key] || ""); }),
        normalizeQuotationItems(record), normalizeQuotationCharges(record.charges)]);
    }

    async function showQuotationPdfPreviewFromDraft() {
      if (!currentQuotationDraft) {
        return;
      }

      const saveButton = document.getElementById("submitQuotationBtn");
      if (saveButton && saveButton.disabled) return;
      const saved = quotationRecords.find(function(record) { return record.quotationNo === currentQuotationDraft.quotationNo; });
      const isNew = !currentQuotationDraft.quotationNo;
      const changed = isEditingQuotation && (!saved || quotationEditableSnapshot(saved) !== quotationEditableSnapshot(currentQuotationDraft));
      if (isNew || changed) {
        const confirmed = await confirmAction({
          title: isNew ? "Save new quotation?" : "Save quotation changes?",
          message: isNew ? "Save this quotation before opening its PDF preview." : "Save the updated quotation before opening its PDF preview.",
          confirmLabel: "Save & Preview"
        });
        if (confirmed) submitCurrentQuotation(true);
        return;
      }
      showQuotationPdfPreview(currentQuotationDraft, "submitted");
    }

    function editQuotationFromPdf() {
      if (!currentQuotationDraft) return;
      activeQuotationCategory = quotationCategoryForRecord(currentQuotationDraft);
      isEditingQuotation = Boolean(currentQuotationDraft.quotationNo);
      editCurrentQuotation();
    }

    function goBackFromQuotationPdf() {
      if (quotationPdfBackMode === "review" && currentQuotationDraft) {
        renderQuotationReview(currentQuotationDraft);
        return;
      }

      if (quotationPdfBackMode === "submitted" && currentQuotationDraft) {
        renderQuotationSubmitted(currentQuotationDraft);
        return;
      }

      renderQuotationList();
    }

    function quotationBottomNotes() {
      return [
        "Hope you will consider our quote in favor and we are in anticipation of your valuable work order in this regard.",
        "If due date and calibration points are required, the same can be requested by email or written request.",
        "Provide operating manual along with the instrument.",
        "This offer does not cover servicing. If instruments are not working and service is possible, estimation charges will be provided after assessment.",
        "Calibration will be performed as per lab approved procedure based on standard measurement practices traceable to National/International standards.",
        "Calibration certificate, calibration label and invoice will be issued."
      ];
    }

    function closeQuotationEmailModal() {
      const modal = document.getElementById("quotationEmailModal");
      if (modal) modal.remove();
    }

    function renderQuotationEmailHistory(records, compact) {
      records = Array.isArray(records) ? records : [];
      if (!records.length) {
        return compact ? "" : `<div class="quotationEmailHistory"><h4>Email delivery history</h4><p class="mutedText">This quotation has not been emailed yet.</p></div>`;
      }
      const latest = records[0];
      if (compact) {
        return `<strong>Email sent ${records.length} time${records.length === 1 ? "" : "s"}.</strong> Latest: ${escapeHtml(formatDate(latest.sentAt))}, from ${escapeHtml(latest.from || "Not recorded")} to ${escapeHtml(latest.to || "Not recorded")}.`;
      }
      return `<div class="quotationEmailHistory"><h4>Email sent ${records.length} time${records.length === 1 ? "" : "s"}</h4>${records.map(function(entry, index) {
        return `<article class="auditEntry"><div class="auditEntryHeader"><strong>${index === 0 ? "Latest email" : `Email ${records.length - index}`}</strong><span>${escapeHtml(formatDate(entry.sentAt))}</span></div><div class="auditEntryMeta">Sent by ${escapeHtml(entry.sentBy || "Unknown user")}</div><ul class="auditChangeList"><li><strong>From:</strong> ${escapeHtml(entry.from || "Not recorded")}</li><li><strong>To:</strong> ${escapeHtml(entry.to || "Not recorded")}</li>${entry.cc ? `<li><strong>CC:</strong> ${escapeHtml(entry.cc)}</li>` : ""}<li><strong>Subject:</strong> ${escapeHtml(entry.subject || "Not recorded")}</li></ul></article>`;
      }).join("")}</div>`;
    }

    function loadQuotationEmailHistory(quotationNo, targetId, compact) {
      portalRpc
        .withSuccessHandler(function(response) {
          const target = document.getElementById(targetId);
          if (!target) return;
          if (!response || !response.success) {
            if (!compact) target.innerHTML = `<div class="quotationEmailHistory"><p class="mutedText">${escapeHtml(response && response.message || "Email history could not be loaded.")}</p></div>`;
            return;
          }
          target.innerHTML = renderQuotationEmailHistory(response.records, compact);
          if (compact && response.count) {
            const actionButton = document.getElementById("quotationApproveEmailButton");
            if (actionButton) actionButton.textContent = "Review & Resend Email";
          }
        })
        .withFailureHandler(function() {
          const target = document.getElementById(targetId);
          if (target && !compact) target.innerHTML = `<div class="quotationEmailHistory"><p class="mutedText">Email history could not be loaded.</p></div>`;
        })
        .getQuotationEmailHistory(quotationNo, getSessionToken());
    }

    function openQuotationEmailDialog() {
      const record = currentQuotationDraft;
      if (!CURRENT_IS_ADMIN || !record || !record.quotationNo) return;
      closeQuotationEmailModal();
      quotationEmailConfiguration = null;
      const subject = `Quotation ${record.quotationNo} from ${COMPANY_INFO.name || APP_NAME}`;
      const message = [
        "Dear Concern",
        "",
        "We thankfully acknowledge the receipt of your inquiry.",
        "",
        "Please find attached our quotation " + record.quotationNo + " for your review.",
        "",
        "We feel that you will find our offer suitable for your requirement and look forward for your valuable order.",
        "",
        "Kindly feel free to contact us on undersigned for more assistance in this regard.",
        "",
        "ಅಭಿನಂದನೆಗಳು / Best Regards,",
        "",
        "Vinay BC",
        "9739040484 / 8904522123 / 080 4989 2288",
        "",
        "M/s. BLR Techno Solutions (OPC) Pvt Ltd.",
        "NABL Accredited Calibration Laboratory",
        "No.16, Vinayaka Nilaya, 2nd main, BHCS 2nd Stage,",
        "Chandra Layout, Vijaya Nagar, Bangalore-560040.",
        "GSTIN : 29AALCB8812H1ZC",
        "Web : https://www.blrts.live/"
      ].join("\n");
      document.body.insertAdjacentHTML("beforeend", `
        <div id="quotationEmailModal" class="auditModalBackdrop" onclick="if(event.target===this) closeQuotationEmailModal()">
          <section class="auditModal" role="dialog" aria-modal="true" aria-labelledby="quotationEmailTitle">
            <header class="auditModalHeader"><h3 id="quotationEmailTitle">Approve &amp; Send · ${escapeHtml(record.quotationNo)}</h3><button class="secondaryButton compactButton" type="button" onclick="closeQuotationEmailModal()">Close</button></header>
            <div class="auditModalBody">
              <form class="quotationEmailForm" onsubmit="event.preventDefault(); approveAndSendQuotationEmail();">
                <label class="field" for="quotationEmailFrom">From<input id="quotationEmailFrom" type="text" value="Loading sender..." readonly aria-readonly="true"></label>
                <label class="field" for="quotationEmailTo">Customer Email <span class="requiredMark">*</span><input id="quotationEmailTo" type="email" value="${escapeHtml(record.customerEmail || "")}" required></label>
                <label class="field" for="quotationEmailCc">CC<input id="quotationEmailCc" type="text" placeholder="Optional; separate multiple addresses with commas"></label>
                <label class="field" for="quotationEmailSubject">Subject <span class="requiredMark">*</span><input id="quotationEmailSubject" type="text" value="${escapeHtml(subject)}" required></label>
                <label class="field" for="quotationEmailMessage">Message <span class="requiredMark">*</span><textarea id="quotationEmailMessage" required>${escapeHtml(message)}</textarea></label>
                <div id="quotationEmailStatus" class="quotationEmailStatus"></div>
                <div class="quotationEmailActions"><button class="secondaryButton compactButton" type="button" onclick="closeQuotationEmailModal()">Cancel</button><button id="quotationEmailSendBtn" class="primaryButton compactButton" type="submit" disabled>Loading Sender...</button></div>
              </form>
            </div>
          </section>
        </div>
      `);
      portalRpc
        .withSuccessHandler(function(response) {
          const fromInput = document.getElementById("quotationEmailFrom");
          const ccInput = document.getElementById("quotationEmailCc");
          const sendButton = document.getElementById("quotationEmailSendBtn");
          const status = document.getElementById("quotationEmailStatus");
          if (!fromInput || !sendButton || !status) return;
          if (!response || !response.success || !response.canSend) {
            fromInput.value = response && response.senderEmail || "Sender unavailable";
            status.className = "quotationEmailStatus error";
            status.textContent = response && (response.senderMessage || response.message) || "Unable to load the sender email.";
            sendButton.textContent = "Sender Unavailable";
            return;
          }
          quotationEmailConfiguration = response;
          fromInput.value = response.senderEmail;
          if (ccInput && !ccInput.value) ccInput.value = currentQuotationDraft && (currentQuotationDraft.customerAlternateSpocEmail || currentQuotationDraft.customerAltEmail) || '';
          status.className = "quotationEmailStatus";
          status.textContent = `Email will be sent from ${response.senderEmail}.`;
          sendButton.disabled = false;
          sendButton.textContent = "Approve & Send Email";
        })
        .withFailureHandler(function() {
          const fromInput = document.getElementById("quotationEmailFrom");
          const sendButton = document.getElementById("quotationEmailSendBtn");
          const status = document.getElementById("quotationEmailStatus");
          if (fromInput) fromInput.value = "Sender unavailable";
          if (sendButton) sendButton.textContent = "Sender Unavailable";
          if (status) {
            status.className = "quotationEmailStatus error";
            status.textContent = "Unable to load the sender email.";
          }
        })
        .getQuotationEmailConfiguration(getSessionToken());
    }

    // Paginate by rendered height, allowing more short rows and fewer multiline rows.
    // Move existing rows to retain their original serial numbers and totals.
    function paginatePdfSheet(source) {
      const stack = document.createElement("div");
      stack.className = "pdfPageStack";
      source.before(stack);
      source.classList.add("paginatedPdf");
      const children = Array.from(source.children);
      const header = children.shift();
      const identity = source.classList.contains("quotationPdf") ? children.shift() : null;
      source.replaceChildren();
      const pages = [];
      let page, itemCount;
      function newPage() {
        page = source.cloneNode(false);
        page.append(header.cloneNode(true));
        if (identity) page.append(identity.cloneNode(true));
        else {
          const reference = document.createElement("div");
          reference.className = "quotationMetaStrip";
          reference.textContent = children.find(function(child) { return child.querySelector(".pdfMetaTable"); })?.innerText.split("\n").filter(Boolean).slice(0, 4).join(" · ") || "SRF";
          page.append(reference);
        }
        stack.append(page);
        pages.push(page);
        itemCount = 0;
      }
      function overflows() {
        const last = page.lastElementChild;
        return last.getBoundingClientRect().bottom - page.getBoundingClientRect().top > 1060;
      }
      newPage();
      children.forEach(function(block) {
        const table = block.matches(".quotationItemGroup, .srfDeviceSection") && block.querySelector("table");
        if (table) {
          const rows = Array.from(table.querySelectorAll("tbody > tr"));
          let section = null;
          rows.forEach(function(row) {
            if (!section) {
              section = block.cloneNode(true);
              section.querySelector("tbody").replaceChildren();
              page.append(section);
            }
            section.querySelector("tbody").append(row);
            if (overflows() && (itemCount > 0 || page.children.length > 3)) {
              row.remove();
              if (!section.querySelector("tbody").children.length) section.remove();
              newPage();
              section = block.cloneNode(true);
              section.querySelector("tbody").replaceChildren(row);
              page.append(section);
            }
            itemCount++;
          });
        } else {
          page.append(block);
          if (overflows() && page.children.length > 3) {
            block.remove();
            newPage();
            page.append(block);
          }
        }
      });
      pages.forEach(function(sheet, index) {
        const number = document.createElement("div");
        number.className = "pdfPageNumber";
        number.textContent = "Page " + (index + 1) + " of " + pages.length;
        sheet.append(number);
      });
      source.remove();
    }

    async function createQuotationPdfDocument() {
      const sheets = Array.from(document.querySelectorAll(".quotationPdf"));
      const sheet = sheets[0];
      if (!sheet || typeof html2canvas !== "function" || !window.jspdf || !window.jspdf.jsPDF) {
        throw new Error("PDF generator is unavailable. Refresh the page and try again.");
      }
      const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
      for (let index = 0; index < sheets.length; index++) {
        const sheet = sheets[index];
        const sheetRect = sheet.getBoundingClientRect();
        const bankDetails = sheet.querySelector(".quotationBankDetails");
        const bankRect = bankDetails && bankDetails.getBoundingClientRect();
        const canvas = await html2canvas(sheet, { scale: 2.2, useCORS: true, backgroundColor: "#ffffff", logging: false });
        if (index) doc.addPage();
        const width = 200;
        const height = canvas.height * width / canvas.width;
        doc.addImage(canvas.toDataURL("image/jpeg", 0.98), "JPEG", 5, 5, width, height, undefined, "FAST");
        // Preserve the searchable bank details on their actual page.
        if (bankRect && sheetRect.width && sheetRect.height) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(4.2);
          doc.text(quotationBankDetailsText(), 7 + (bankRect.left - sheetRect.left) / sheetRect.width * width,
            7 + (bankRect.top - sheetRect.top) / sheetRect.height * height,
            { renderingMode: "invisible", lineHeightFactor: 1.15 });
        }
      }
      return doc;
    }

    function quotationBankDetailsText() {
      return [
        "BANK & PAYMENT DETAILS",
        "Beneficiary Name: BLR TECHNO SOLUTIONS (OPC) PRIVATE LIMITED",
        "Account No.: 9739040484",
        "Bank Name: Kotak Mahindra Bank",
        "Account Type: Current Account",
        "Bank Address: Kotak Mahindra Bank Ltd, 1562, Chandra Layout, Attiguppe, Bangalore - 560040, Karnataka, India",
        "MICR Code: 560485032",
        "IFSC Code: KKBK0008164",
        "MSME REG No.: UDYAM-KR-02-0009152",
        "CIN: U71200KA2023OPC177811",
        "GST Number: 29AALCB8812H1ZC",
        "PAN Number: AALCB8812H",
        "TAN Number: BLRB25608C",
        "ESI Registration Number: 53000726030000999",
        "EPF Number: PYPNY3095955000",
        "Contact Person: Vinay.B.C",
        "Mobile Number: 9739040484",
        "E-Mail: blrcalibration@gmail.com & vinfo@blrts.live",
        "UPI ID: 9739040484@kotak"
      ];
    }

    async function createQuotationPdfBase64() {
      const doc = await createQuotationPdfDocument();
      return doc.output("datauristring").split(",")[1];
    }

    function documentPdfFileName(parts) {
      return parts.map(part=>String(part || '').trim().replace(/[\\/:*?"<>|\x00-\x1f]+/g,'-').replace(/\s+/g,'-').replace(/[. ]+$/g,'')).filter(Boolean).join('_')+'.pdf';
    }
    function quotationPdfFileName(record) {
      return documentPdfFileName([record && record.quotationNo || 'QUOTATION',record && record.customerId]);
    }
    function invoicePdfFileName(record) {
      return documentPdfFileName([record && record.invoiceNo || 'INVOICE',record && (record.fields && record.fields.customerName || record.customerName)]);
    }

    async function downloadCurrentQuotationPdf(button) {
      const record = currentQuotationDraft;
      if (!record) return;
      const originalText = button && button.textContent || "Download PDF";

      if (button) {
        button.disabled = true;
        button.textContent = "Preparing PDF...";
      }

      try {
        const doc = await createQuotationPdfDocument();
        doc.save(quotationPdfFileName(record));
        if (record.quotationNo) {
          portalRpc.logQuotationAction(record.quotationNo, "PDF Downloaded", {
            fileName: quotationPdfFileName(record)
          }, getSessionToken());
        }
      }
      catch (error) {
        alert(error && error.message || "Unable to download the quotation PDF.");
      }
      finally {
        if (button) {
          button.disabled = false;
          button.textContent = originalText;
        }
      }
    }

    async function approveAndSendQuotationEmail() {
      const record = currentQuotationDraft;
      const button = document.getElementById("quotationEmailSendBtn");
      const status = document.getElementById("quotationEmailStatus");
      if (!CURRENT_IS_ADMIN || !record || !record.quotationNo || !button || !status) return;
      if (!quotationEmailConfiguration || !quotationEmailConfiguration.canSend || !quotationEmailConfiguration.senderEmail) {
        status.className = "quotationEmailStatus error";
        status.textContent = "A valid logged-in Admin sender account is required.";
        return;
      }
      const recipientEmail = formValue("quotationEmailTo");
      const confirmed = await confirmAction({ title: "Send quotation email?", message: `From: ${quotationEmailConfiguration.senderEmail}\nTo: ${recipientEmail}\nQuotation: ${record.quotationNo}\n\nConfirm to approve and send this quotation.`, confirmLabel: "Approve & Send" });
      if (!confirmed) return;
      button.disabled = true;
      button.textContent = "Preparing PDF...";
      status.className = "quotationEmailStatus";
      status.textContent = "Generating the approved quotation PDF.";
      try {
        const pdfBase64 = await createQuotationPdfBase64();
        button.textContent = "Sending...";
        status.textContent = "Sending the quotation to the customer.";
        portalRpc
          .withSuccessHandler(function(response) {
            if (!response || !response.success) {
              button.disabled = false;
              button.textContent = "Approve & Send Email";
              status.className = "quotationEmailStatus error";
              status.textContent = response && response.message || "Unable to send the quotation email.";
              return;
            }
            currentQuotationDraft = response.record || currentQuotationDraft;
            quotationRecords = quotationRecords.map(function(item) { return item.quotationNo === currentQuotationDraft.quotationNo ? currentQuotationDraft : item; });
            status.textContent = response.message || "Quotation approved and emailed successfully.";
            button.textContent = "Sent";
            setTimeout(function() { closeQuotationEmailModal(); showQuotationPdfPreview(currentQuotationDraft, quotationPdfBackMode); }, 900);
          })
          .withFailureHandler(function() {
            button.disabled = false;
            button.textContent = "Approve & Send Email";
            status.className = "quotationEmailStatus error";
            status.textContent = "Unable to contact the server. The email was not sent.";
          })
          .approveAndEmailQuotation({
            quotationNo: record.quotationNo,
            to: formValue("quotationEmailTo"),
            cc: formValue("quotationEmailCc"),
            subject: formValue("quotationEmailSubject"),
            message: formValue("quotationEmailMessage"),
            confirmedSenderEmail: quotationEmailConfiguration.senderEmail,
            pdfBase64: pdfBase64
          }, getSessionToken());
      }
      catch (error) {
        button.disabled = false;
        button.textContent = "Approve & Send Email";
        status.className = "quotationEmailStatus error";
        status.textContent = error && error.message || "Unable to generate the quotation PDF.";
      }
    }

    function showQuotationPdfPreview(record, backMode, referenceHost) {
      if(!referenceHost) currentQuotationDraft = record;
      if(!referenceHost) quotationPdfBackMode = backMode || "list";
      const totals = quotationTotals(record.items, record.discountPercent, record.charges, record.roundOffEnabled);
      const hasDiscount = totals.discountPercent > 0 && totals.discountAmount > 0;
      if(!referenceHost) quotationEmailConfiguration = null;

      const render = referenceHost ? html=>{referenceHost.innerHTML=html;referenceHost.querySelectorAll(".panelHeader,.quotationEmailSideCanvas").forEach(el=>el.remove());} : setContent;
      render(`
        <div class="panelHeader noPrint">
          <div>
            <h2>Quotation PDF Preview</h2>
            <p>Use print to save this preview as a PDF.</p>
          </div>
          <div class="panelActions">
            ${record.quotationNo ? (CURRENT_IS_ADMIN
              ? `<button id="quotationApproveEmailButton" class="primaryButton compactButton" type="button" onclick="openQuotationEmailDialog()">Approve &amp; Send Email</button>`
              : `<span tabindex="0" title="Only Admin role users can approve and send email to customers"><button class="primaryButton compactButton" type="button" disabled aria-label="Approve and Send Email. Only Admin role users can approve and send email to customers">Approve &amp; Send Email</button></span>`
            ) : ""}
            <button class="secondaryButton compactButton" type="button" onclick="editQuotationFromPdf()">Edit Quotation</button>
            <button id="quotationDownloadPdfButton" class="primaryButton compactButton" type="button" onclick="downloadCurrentQuotationPdf(this)">
              Download PDF
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="printCurrentPdf()">
              Print / Save PDF
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="goBackFromQuotationPdf()">
              Back
            </button>
          </div>
        </div>

        <div class="quotationPreviewWorkspace">
        <article class="pdfSheet quotationPdf">
          <header class="quotationPdfHeader">
            <img class="pdfLogo" src="${escapeHtml(LOGO_URL)}" alt="${escapeHtml(COMPANY_INFO.name || APP_NAME)} logo">
            <div class="quotationBrand">
              <h2>${escapeHtml(COMPANY_INFO.name || APP_NAME)}</h2>
              <p>${escapeHtml(COMPANY_INFO.address || "")}</p>
              <p>${escapeHtml(COMPANY_INFO.quotationContact || COMPANY_INFO.contact || "")}</p>
              <p class="quotationCertificate">Certificate Number : ${escapeHtml(COMPANY_INFO.quotationCertificateNumber || "CC-3824")}</p>
              <p>A NABL Accredited Calibration Laboratory</p>
            </div>
            <h1 class="quotationHeading">Quotation</h1>
          </header>

          <div class="quotationMetaStrip">
            <span><strong>Quotation No:</strong> ${escapeHtml(record.quotationNo || "Draft")}</span>
            <span><strong>Type:</strong> ${escapeHtml(record.type || "Calibration")}</span>
            <span><strong>Quotation Date:</strong> ${escapeHtml(formatDateOnly(record.createdAt || new Date()))}</span>
          </div>

          <section class="quotationAddressGrid">
            <div class="quotationAddressBlock">
              <h3>Quotation To</h3>
              <strong>${escapeHtml(displayValue(record.customerName))}</strong>
              <p><b>Customer ID:</b> ${escapeHtml(displayValue(record.customerId))}</p>
              <p>${escapeHtml(displayValue(record.customerAddress))}</p>
              ${record.customerGstin ? `<p><b>GSTIN:</b> ${escapeHtml(record.customerGstin)}</p>` : ""}
            </div>
            <div class="quotationAddressBlock">
              <h3>Contact Details</h3>
              <strong>Quotation for ${escapeHtml(record.type || "Calibration")}</strong>
              ${record.customerSpocName || record.customerSpocPhone || record.customerSpocEmail || record.customerEmail ? `<p><b>SPOC:</b> ${escapeHtml(displayValue(record.customerSpocName))}</p><p><b>SPOC E-mail:</b> ${escapeHtml(displayValue(record.customerSpocEmail || record.customerEmail))}</p><p><b>SPOC Phone:</b> ${escapeHtml(displayValue(record.customerSpocPhone || record.customerPhone))}</p>` : ""}
              ${record.customerAlternateSpocName || record.customerAlternateSpocEmail || record.customerAlternateSpocPhone ? `<p><b>Alternate SPOC:</b> ${escapeHtml(displayValue(record.customerAlternateSpocName))}</p><p><b>Alternate SPOC E-mail:</b> ${escapeHtml(displayValue(record.customerAlternateSpocEmail))}</p><p><b>Alternate SPOC Phone:</b> ${escapeHtml(displayValue(record.customerAlternateSpocPhone || record.customerAltPhone))}</p>` : ""}
              <p><b>Validity:</b> ${escapeHtml(record.validity || "30 Days")}</p>
            </div>
          </section>

          ${renderQuotationGroupedTables(record, true)}

          <section class="quotationTotalsGrid">
            <div class="quotationInfoBlock">
              <h3>Commercial Details</h3>
              <table class="quotationInfoTable">
                <tbody>
                  <tr><th>Validity</th><td>${escapeHtml(record.validity || "30 Days")}</td></tr>
                  <tr><th>GSTIN No</th><td>29AALCB8812H1ZC</td></tr>
                  <tr><th>SAC Code</th><td>998346</td></tr>
                  <tr><th>Payment Terms</th><td>${escapeHtml(record.paymentTerms || "30 days from invoice date")}</td></tr>
                </tbody>
              </table>
              <div class="quotationRemarks"><strong>Remarks:</strong> ${escapeHtml(displayValue(record.notes))}</div>
            </div>
            <table class="quotationTotalsTable">
              <tbody>
                <tr><th>Sub Total</th><td>Rs ${escapeHtml(formatCurrency(totals.subTotal + totals.standardChargesTotal))}</td></tr>
                ${hasDiscount ? `<tr><th>Overall Discount (${escapeHtml(totals.discountPercent)}%)</th><td>Rs ${escapeHtml(formatCurrency(totals.discountAmount))}</td></tr>` : ""}
                ${hasDiscount || totals.standardChargesTotal ? `<tr><th>Taxable Total</th><td>Rs ${escapeHtml(formatCurrency(totals.taxableTotal))}</td></tr>` : ""}
                <tr><th>GST (${escapeHtml(totals.gstPercent)}%)</th><td>Rs ${escapeHtml(formatCurrency(totals.gstAmount))}</td></tr>
                ${totals.roundOffEnabled ? `<tr><th>Round off</th><td>Rs ${escapeHtml(formatCurrency(totals.roundOff))}</td></tr>` : ""}<tr class="quotationGrandTotal"><th>Grand Total</th><td>Rs ${escapeHtml(formatCurrency(totals.grandTotal))}</td></tr>
              </tbody>
            </table>
          </section>

          <section class="quotationTerms">
            <h3>Notes &amp; Terms</h3>
            <ol>
              ${quotationBottomNotes().map(function(note) {
                return `<li>${escapeHtml(note)}</li>`;
              }).join("")}
            </ol>
          </section>

          <section class="quotationBankPanel" aria-label="Bank and payment details">
            <div class="quotationBankTitle">
              <span>Bank &amp; Payment Details</span>
              <span>For NEFT / RTGS / UPI payments</span>
            </div>
            <div class="quotationBankDetails">
              <div class="quotationBankBeneficiary">
                <strong>Beneficiary Name</strong><span>BLR TECHNO SOLUTIONS (OPC) PRIVATE LIMITED</span>
              </div>
              <dl class="quotationBankList">
                <dt>Account No.</dt><dd>9739040484</dd>
                <dt>Bank</dt><dd>Kotak Mahindra Bank</dd>
                <dt>Account Type</dt><dd>Current Account</dd>
                <dt>Bank Address</dt><dd>Kotak Mahindra Bank Ltd, 1562, Chandra Layout, Attiguppe, Bangalore - 560040, Karnataka, India</dd>
                <dt>MICR</dt><dd>560485032</dd>
                <dt>IFSC</dt><dd>KKBK0008164</dd>
              </dl>
              <dl class="quotationBankList">
                <dt>MSME REG No.</dt><dd>UDYAM-KR-02-0009152</dd>
                <dt>CIN</dt><dd>U71200KA2023OPC177811</dd>
                <dt>GST</dt><dd>29AALCB8812H1ZC</dd>
                <dt>PAN</dt><dd>AALCB8812H</dd>
                <dt>TAN</dt><dd>BLRB25608C</dd>
                <dt>ESI</dt><dd>53000726030000999</dd>
                <dt>EPF</dt><dd>PYPNY3095955000</dd>
                <dt>Contact</dt><dd>Vinay.B.C · 9739040484</dd>
                <dt>E-Mail</dt><dd>blrcalibration@gmail.com<br>vinfo@blrts.live</dd>
              </dl>
              <div class="quotationPaymentQr">
                <img src="${QUOTATION_PAYMENT_QR_V2}" alt="UPI payment QR code">
                <div>
                  Scan to Pay
                  <small>UPI ID: 9739040484@kotak</small>
                </div>
              </div>
            </div>
          </section>

          <footer class="pdfFooter">
            <span>${escapeHtml(record.footerCode || "LAB/7.1/FF/01")}</span>
            <span>*Computer Generated hence no signature required.</span>
          </footer>
        </article>
        ${CURRENT_IS_ADMIN && record.quotationNo ? `<aside class="quotationEmailSideCanvas noPrint"><h3>Email History</h3><p>Review previous customer deliveries before resending.</p><div id="quotationEmailHistory">Loading previous email history...</div></aside>` : ""}
        </div>
      `);
      paginatePdfSheet((referenceHost || document).querySelector(".quotationPdf"));
      if (!referenceHost && CURRENT_IS_ADMIN && record.quotationNo) {
        loadQuotationEmailHistory(record.quotationNo, "quotationEmailHistory", false);
      }
    }

    function updateQuotationRecordSrf(quotationNo, srfNo) {
      quotationRecords = quotationRecords.map(function(record) {
        if (record.quotationNo === quotationNo) {
          record.srfNo = srfNo;
          record.srfCreatedAt = new Date().toISOString();
          record.status = "SRF Generated";
        }

        return record;
      });

      if (currentQuotationDraft && currentQuotationDraft.quotationNo === quotationNo) {
        currentQuotationDraft.srfNo = srfNo;
        currentQuotationDraft.srfCreatedAt = new Date().toISOString();
        currentQuotationDraft.status = "SRF Generated";
      }
    }

    function quotationToSrfDraft(record) {
      const items = normalizeQuotationItems(record);
      const devices = [];
      const groupedService = items.some(item=>item.serviceAt === 'Onsite') && items.every(item=>['Lab','Onsite'].includes(item.serviceAt));

      items.forEach(function(item, quotationItemIndex) {
        const requestedQuantity = Math.round(Number(item.quantity || 1));
        const quantity = isNaN(requestedQuantity) ? 1 : Math.max(requestedQuantity, 1);

        for (let i = 0; i < (groupedService ? 1 : quantity); i++) {
          devices.push({
            quotationItemIndex: quotationItemIndex,
            quotationGrouped: groupedService && quantity > 1,
            nomenclature: quotationInstrumentLabel(item),
            make: "",
            model: item.rangeModel || "",
            serialNo: "",
            idNo: "",
            range: item.rangeModel || "",
            scope: srfScope(item.scope),
            serviceAt: item.serviceAt || "",
            quantity: groupedService ? quantity : 1,
            remarks: item.remarks || "",
            accessories: ""
          });
        }
      });

      return {
        quotationNo: record.quotationNo || "",
        type: "Service Request Form",
        customerName: record.customerName || "",
        customerId: record.customerId || "",
        customerPhone: record.customerPhone || "",
        customerEmail: record.customerEmail || "",
        customerAltPhone: record.customerAltPhone || "",
        customerAltEmail: record.customerAltEmail || "",
        customerAddress: record.customerAddress || "",
        dcReferenceNo: "",
        customerSpocName: record.customerSpocName || "",
        customerSpocEmail: record.customerSpocEmail || record.customerEmail || "",
        customerSpocPhone: record.customerSpocPhone || record.customerPhone || "",
        customerAlternateSpocName: record.customerAlternateSpocName || "",
        customerAlternateSpocEmail: record.customerAlternateSpocEmail || record.customerAltEmail || "",
        customerAlternateSpocPhone: record.customerAlternateSpocPhone || record.customerAltPhone || "",
        devices: devices.length ? devices : [emptyDevice()],
        sourceQuotationItems: items,
        sourceQuotationTotals: quotationTotals(items, record.discountPercent, record.charges, record.roundOffEnabled),
        sourceQuotationDiscountPercent: normalizeDiscountPercent(record.discountPercent),
        sourceQuotationType: record.type || "",
        accessories: "",
        specificInstructions: record.notes || "",
        calibrationAdjustments: "",
        calibrationDueFrequency: "",
        conformityRequired: "",
        conformityAcceptanceCriteria: "",
        decisionRuleManual: false,
        decisionRuleUncertainty: false,
        decisionRuleCustomerRequirement: false,
        decisionRulePassText: "",
        decisionRuleFailText: "",
        capacityNablScope: "",
        capacityNoSpecify: "",
        reviewedAcceptedBy: "",
        receiptCondition: "",
        probableCompletionDate: "",
        status: "Draft"
      };
    }

    function findQuotationCustomer(record) {
      return customers.find(function(customer) {
        return customer.name === record.customerName && customer.id === record.customerId;
      }) || customers.find(function(customer) {
        return customer.id && customer.id === record.customerId;
      }) || {
        name: record.customerName,
        id: record.customerId,
        phone: record.customerPhone,
        email: record.customerEmail,
        altPhone: record.customerAltPhone,
        altEmail: record.customerAltEmail,
        address: record.customerAddress,
        contactPerson: record.customerContactPerson,
        gstin: record.customerGstin,
        billingAddress: record.customerBillingAddress,
        serviceAddress: record.customerServiceAddress,
        spocName: record.customerSpocName,
        spocEmail: record.customerSpocEmail,
        spocPhone: record.customerSpocPhone,
        alternateSpocName: record.customerAlternateSpocName,
        alternateSpocEmail: record.customerAlternateSpocEmail,
        alternateSpocPhone: record.customerAlternateSpocPhone
      };
    }

    function openSrfDraftFromQuotation(record) {
      currentQuotationDraft = record;
      currentSrfDraft = quotationToSrfDraft(record);
      activeSrfType = currentSrfDraft.type;
      selectedCustomer = findQuotationCustomer(record);
      srfDevices = normalizeDevices(currentSrfDraft);

      if (!srfDevices.length) {
        srfDevices = [emptyDevice()];
      }

      renderSrfForm();
    }

    function generateSrfForQuotation(quotationNo) {
      const record = quotationRecords.find(function(item) {
        return item.quotationNo === quotationNo;
      }) || (
        currentQuotationDraft && currentQuotationDraft.quotationNo === quotationNo ? currentQuotationDraft : null
      );

      if (!record) {
        showError("Quotation unavailable", "Refresh quotations and try generating the SRF again.", "loadQuotations()");
        return;
      }

      if (record.srfNo) {
        viewSrfFromQuotation(record.srfNo);
        return;
      }

      if (customers.length) {
        openSrfDraftFromQuotation(record);
        return;
      }

      showLoading("Preparing SRF draft", "Loading customers so the quotation can pre-fill the SRF form.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Customers unavailable", (response && response.message) || "Unable to load customers.", "loadQuotations()");
            return;
          }

          customers = response.customers || [];
          openSrfDraftFromQuotation(record);
        })
        .withFailureHandler(function() {
          showError("Customers unavailable", "Unable to contact the server.", "loadQuotations()");
        })
        .getCustomers(getSessionToken());
    }

    function viewSrfFromQuotation(srfNo) {
      if (String(srfNo).includes(",")) {
        const quote = quotationRecords.find(function(record) { return record.srfNo === srfNo; }) || currentQuotationDraft;
        srfFilter = { search: quote ? quote.quotationNo : "", type: "", status: "", page: 1 };
        loadSRF();
        return;
      }
      showLoading("Loading SRF", "Opening the SRF generated from this quotation.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("SRF unavailable", (response && response.message) || "Unable to load SRF.", "loadQuotations()");
            return;
          }

          currentSrfDraft = response.record;
          showSrfPdfPreview(response.record, "quote");
        })
        .withFailureHandler(function() {
          showError("SRF unavailable", "Unable to contact the server.", "loadQuotations()");
        })
        .getSRFByNo(srfNo, getSessionToken());
    }

    function srfScope(value) {
      return value === "NABL" ? "NABL" : (value === "Non-NABL" || value === "Non-NABL/ISO" ? "Non-NABL" : "");
    }

    function srfRecordScope(record) {
      return srfScope(record.type) || "Unassigned";
    }

    function srfServiceSummary(record) {
      return Array.from(new Set(normalizeDevices(record).map(function(device) { return device.serviceAt; }).filter(Boolean))).join(" / ") || "—";
    }

    function srfHasLabDevices(record) {
      return normalizeDevices(record).some(function(device) { return device.serviceAt === "Lab"; });
    }

    function editSrfFromList(index) {
      currentSrfDraft = Object.assign({}, srfRecords[index], { status: "Draft" });
      editCurrentSrf();
    }

    function loadSRF() {
      showLoading("Loading SRFs", "Please wait while service request forms are refreshed.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("SRFs unavailable", (response && response.message) || "Unable to load SRF records.", "loadSRF()");
            return;
          }

          srfRecords = response.records || [];
          renderSrfList();
        })
        .withFailureHandler(function() {
          showError("SRFs unavailable", "Unable to contact the server.", "loadSRF()");
        })
        .getSRFs(getSessionToken());
    }

    function getFilteredSrfItems() {
      const search = normalizeText(srfFilter.search);

      return srfRecords.map(function(record, index) {
          return {
            record: record,
            index: index
          };
        })
        .sort(function(a,b) { return documentNumberCompareDesc(a.record,b.record,"srfNo"); })
        .filter(function(item) {
          const record = item.record;
          const status = record.status || "Submitted";
          const haystack = normalizeText([
            record.srfNo,
            record.quotationNo,
            srfRecordScope(record),
            srfServiceSummary(record),
            record.customerName,
            record.customerEmail,
            record.customerPhone,
            record.createdBy,
            status,
            deviceSummary(record)
          ].join(" "));

          return (!search || haystack.indexOf(search) !== -1) &&
            (!srfFilter.serviceAt || normalizeDevices(record).some(device=>device.serviceAt===srfFilter.serviceAt)) &&
            (!srfFilter.type || srfRecordScope(record) === srfFilter.type) &&
            (!srfFilter.status || status === srfFilter.status) &&
            (!srfFilter.invoiceStatus || record.invoiceStatus === srfFilter.invoiceStatus) &&
            (!srfFilter.validation || (srfFilter.validation === "Required" ? record.validateBeforeRemoteGeneration === true : !record.validateBeforeRemoteGeneration));
        });
    }

    function renderSrfFilters(filteredCount) {
      const types = ["NABL", "Non-NABL", "Unassigned"];
      const statuses = uniqueValues(srfRecords, function(record) {
        return record.status || "Submitted";
      });

      return `
        <div class="filterPanel">
          <div class="filterHeader">
            <strong>SRF Filters</strong>
            <span>${filteredCount} of ${srfRecords.length} records</span>
          </div>
          <div class="filterGrid">
            <label class="filterField" for="srfSearchFilter">
              Search
              <input id="srfSearchFilter" type="search" value="${escapeHtml(srfFilter.search)}" placeholder="SRF no, customer, email, device">
            </label>
            <label class="filterField">Service at<select id="srfServiceFilter">${renderSelectOptions(["Lab","Onsite"],srfFilter.serviceAt,"All locations")}</select></label><label class="filterField" for="srfTypeFilter">
              Scope
              <select id="srfTypeFilter">
                ${renderSelectOptions(types, srfFilter.type, "All scopes")}
              </select>
            </label>
            <label class="filterField" for="srfStatusFilter">
              Status
              <select id="srfStatusFilter">
                ${renderSelectOptions(statuses, srfFilter.status, "All statuses")}
              </select>
            </label>
            <label class="filterField" for="srfInvoiceStatusFilter">Invoice status
              <select id="srfInvoiceStatusFilter">${renderSelectOptions(['Not invoiced','Partially invoiced','Invoiced','Needs review'], srfFilter.invoiceStatus, 'All invoice statuses')}</select>
            </label>
            <label class="filterField" for="srfValidationFilter">
              Validation before generation
              <select id="srfValidationFilter">${renderSelectOptions(["Required", "Not required"], srfFilter.validation, "All SRFs")}</select>
            </label>
            <button class="primaryButton compactButton" type="button" onclick="applySrfFilters()">
              Apply
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="clearSrfFilters()">
              Clear
            </button>
          </div>
        </div>
      `;
    }

    function applySrfFilters() {
      srfFilter.search = formValue("srfSearchFilter");
      srfFilter.serviceAt = formValue("srfServiceFilter");
      srfFilter.type = formValue("srfTypeFilter");
      srfFilter.status = formValue("srfStatusFilter");
      srfFilter.validation = formValue("srfValidationFilter");
      srfFilter.invoiceStatus = formValue("srfInvoiceStatusFilter");
      srfFilter.page = 1;
      renderSrfList();
    }

    function clearSrfFilters() {
      srfFilter = {
        search: "",
        type: "",
        status: "",
        page: 1
      };
      renderSrfList();
    }

    function setSrfPage(page) {
      srfFilter.page = page;
      renderSrfList();
    }

    function renderSrfList() {
      let body = `
        <div class="emptyState">
          <div>
            <h2>No SRFs found</h2>
            <p>Create a NABL or Non-NABL service request to start the workflow.</p>
          </div>
        </div>
      `;

      if (srfRecords.length) {
        const filteredItems = getFilteredSrfItems();
        const totalPages = Math.max(Math.ceil(filteredItems.length / PAGE_SIZE), 1);
        srfFilter.page = clampPage(srfFilter.page, totalPages);
        const pageSlice = getPageSlice(filteredItems, srfFilter.page);

        body = `
          ${renderSrfFilters(filteredItems.length)}
          ${filteredItems.length ? `
            <div class="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>SRF No</th>
                    <th>Scope</th><th>Service at</th><th>Quotation No</th>
                    <th>Customer</th>
                    <th>Devices</th>
                    <th>Created</th>
                    <th>Status</th><th>Invoice status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${pageSlice.rows.map(function(item) {
                    const record = item.record;

                    return `
                      <tr>
                        <td>${escapeHtml(record.srfNo)}</td>
                        <td>${escapeHtml(srfRecordScope(record))}</td><td>${escapeHtml(srfServiceSummary(record))}</td><td>${escapeHtml(record.quotationNo || "—")}</td>
                        <td>${escapeHtml(record.customerName)}</td>
                        <td>${escapeHtml(deviceSummary(record))}</td>
                        <td>${escapeHtml(formatDate(record.createdAt))}</td>
                        <td><span class="statusPill">${escapeHtml(record.status || "Submitted")}</span>${srfValidationTag(record)}</td>
                        <td><span class="statusPill ${record.invoiceStatus === 'Invoiced' ? 'invoicePaid' : record.invoiceStatus === 'Partially invoiced' ? 'invoicePartial' : record.invoiceStatus === 'Needs review' ? 'invoiceReview' : 'invoiceUnpaid'}">${escapeHtml(record.invoiceStatus || "Not invoiced")}</span></td>
                        <td><div class="listRowActions">
                          <button class="quotationIconButton" type="button" title="Edit SRF" aria-label="Edit SRF" onclick="editSrfFromList(${item.index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button>
                          <button class="quotationIconButton" type="button" title="PDF Preview" aria-label="PDF Preview" onclick="showSrfPdfPreviewFromList(${item.index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l4 4V21.5H6z"></path><path d="M14 2.5v4h4M8.5 16.5h7M8.5 12.5h7"></path></svg></button>
                        </div></td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
            ${renderPagination(filteredItems.length, srfFilter.page, "setSrfPage")}
          ` : `
            <div class="emptyState">
              <div>
                <h2>No matching SRFs</h2>
                <p>Adjust the highlighted filters to widen the result set.</p>
              </div>
            </div>
          `}
        `;
      }

      setContent(`
        ${moduleMetricsMarkup("srf")}
        <div class="panelHeader">
          <div>
            <h2>Service Request Forms</h2>
            <p>Review existing SRFs or add a new NABL or Non-NABL request.</p>
          </div>
          <div class="panelActions">
            <button class="secondaryButton compactButton" type="button" onclick="openExportSummary('srf')">Export summary</button>
            <button class="primaryButton compactButton" type="button" onclick="showSrfTypeSelection()">
              Add SRF
            </button>
          </div>
        </div>
        ${renderWorkflowBanner("srf", "SRF workflow", "Complete instrument and calibration details here. Use Save & Preview SRF and confirm to save the request.")}
        <div class="panelActions" style="margin-bottom:16px">
          ${["", "NABL", "Non-NABL", "Unassigned"].map(function(scope) { return `<button type="button" class="${srfFilter.type === scope ? "primaryButton" : "secondaryButton"} compactButton" onclick="srfFilter.type='${scope}';srfFilter.page=1;renderSrfList()">${scope || "All scopes"}</button>`; }).join("")}
        </div>
        ${body}
      `);
    }

    function showSrfTypeSelection() {
      currentSrfDraft = null;
      selectedCustomer = null;
      activeSrfType = "";
      srfDevices = [emptyDevice()];

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>Add SRF</h2>
            <p>Select the service request type.</p>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="renderSrfList()">
            Back
          </button>
        </div>

        <div class="srfTypeGrid">
          <button class="srfTypeCard lab" type="button" onclick="showSrfForm('NABL')">
            <strong>NABL</strong>
            <span>Create a request for devices under NABL scope.</span>
          </button>
          <button class="srfTypeCard onsite" type="button" onclick="showSrfForm('Non-NABL')">
            <strong>Non-NABL</strong>
            <span>Create a request for devices outside NABL scope.</span>
          </button>
        </div>
      `);
    }

    function showSrfForm(type) {
      activeSrfType = type;
      selectedCustomer = null;
      currentSrfDraft = null;
      srfDevices = [emptyDevice()];

      if (customers.length) {
        renderSrfForm();
        return;
      }

      showLoading("Loading customers", "Please wait while customer records are loaded.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Customers unavailable", (response && response.message) || "Unable to load customers.", "showSrfTypeSelection()");
            return;
          }

          customers = response.customers || [];
          renderSrfForm();
        })
        .withFailureHandler(function() {
          showError("Customers unavailable", "Unable to contact the server.", "showSrfTypeSelection()");
        })
        .getCustomers(getSessionToken());
    }

    function customerOptionLabel(customer) {
      if (!customer) {
        return "";
      }

      return customer.id ? customer.name + " (" + customer.id + ")" : customer.name;
    }

    function renderCustomerOptions() {
      return customers
        .map(function(customer) {
          return `<option value="${escapeHtml(customerOptionLabel(customer))}" label="${escapeHtml([customer.id, customer.name].filter(Boolean).join(" · "))}"></option>`;
        })
        .join("");
    }

    function getCustomerSearchValue() {
      return selectedCustomer ? customerOptionLabel(selectedCustomer) : "";
    }

    function renderDeviceInputs() {
      const serviceMode = srfServiceMode(currentSrfDraft || { devices: srfDevices });

      if (!serviceMode) {
        return `<p class="srfDeviceHint">Select Lab, Onsite or Both above to configure the device fields.</p>`;
      }

      return srfDevices.map(function(device, index) {
        const serviceAt = serviceMode === "Both" ? device.serviceAt : serviceMode;
        device.serviceAt = serviceAt;
        return `
          <div class="deviceCard">
            <div class="deviceCardTitle">
              <span>Device ${index + 1}</span>
              ${srfDevices.length > 1 ? `
                <button class="secondaryButton compactButton" type="button" onclick="removeDevice(${index})">
                  Remove
                </button>
              ` : ""}
            </div>

            <div class="srfDeviceFields ${serviceAt === "Onsite" ? "isOnsite" : "isLab"}">
              <label class="field srfDeviceNomenclature" for="device_${index}_nomenclature">
                ${serviceAt === "Onsite" ? "Instrument name" : "Nomenclature"} <span class="requiredMark">*</span>
                <input id="device_${index}_nomenclature" type="text" value="${escapeHtml(device.nomenclature)}" required>
              </label>

              ${serviceAt === "Onsite" ? `
              <label class="field" for="device_${index}_quantity">
                Quantity <span class="requiredMark">*</span>
                <input id="device_${index}_quantity" type="number" min="1" step="1" value="${escapeHtml(device.quantity || 1)}" required>
              </label>

              <label class="field" for="device_${index}_remarks">
                Remarks
                <input id="device_${index}_remarks" type="text" value="${escapeHtml(device.remarks || "")}">
              </label>
              ` : `
              ${serviceMode === 'Both' ? `<label class="field" for="device_${index}_quantity">Quantity <span class="requiredMark">*</span><input id="device_${index}_quantity" type="number" min="1" step="1" value="${escapeHtml(device.quantity || 1)}" required></label>` : ''}
              <label class="field" for="device_${index}_make">
                Make <span class="requiredMark">*</span>
                <input id="device_${index}_make" type="text" value="${escapeHtml(device.make)}" required>
              </label>

              <label class="field" for="device_${index}_model">
                Model <span class="requiredMark">*</span>
                <input id="device_${index}_model" type="text" value="${escapeHtml(device.model)}" required>
              </label>

              <label class="field" for="device_${index}_serialNo">
                Serial No <span class="requiredMark">*</span>
                <input id="device_${index}_serialNo" type="text" value="${escapeHtml(device.serialNo)}" required>
              </label>

              <label class="field" for="device_${index}_idNo">
                Id No <span class="requiredMark">*</span>
                <input id="device_${index}_idNo" type="text" value="${escapeHtml(device.idNo)}" required>
              </label>

              <label class="field srfDeviceRange" for="device_${index}_range">
                Range <span class="requiredMark">*</span>
                <input id="device_${index}_range" type="text" value="${escapeHtml(device.range)}" required>
              </label>
              <label class="field srfDeviceAccessories" for="device_${index}_accessories">
                Accessories
                <input id="device_${index}_accessories" type="text" placeholder="Optional" value="${escapeHtml(device.accessories || "")}">
              </label>
              `}
              <label class="field srfDeviceScope" for="device_${index}_scope">Scope <span class="requiredMark">*</span>
                <select id="device_${index}_scope" required ${currentSrfDraft && currentSrfDraft.srfNo ? "disabled" : ""}>${renderSelectOptions(["NABL", "Non-NABL"], device.scope, "Select scope")}</select>
              </label>
              <label class="field srfDeviceServiceAt" for="device_${index}_serviceAt">Service at <span class="requiredMark">*</span>
                <select id="device_${index}_serviceAt" required ${serviceMode === "Both" ? `onchange="handleDeviceServiceAtChange(${index})"` : "disabled"}>${renderSelectOptions(["Lab", "Onsite"], serviceAt, "Select service at")}</select>
              </label>
            </div>
          </div>
        `;
      }).join("");
    }

    function srfServiceMode(record) {
      if (record && ["Lab", "Onsite", "Both"].includes(record.serviceMode)) return record.serviceMode;
      const services = Array.from(new Set(normalizeDevices(record || { devices: srfDevices }).map(function(device) { return device.serviceAt; }).filter(Boolean)));
      return services.length > 1 ? "Both" : services[0] || "";
    }

    function setSrfServiceMode(mode) {
      const radio = document.querySelector('input[name="srfServiceMode"][value="' + mode + '"]');
      if (radio) radio.checked = true;
      if (document.getElementById("device_0_nomenclature")) srfDevices = collectDeviceInputs();
      if (currentSrfDraft && currentSrfDraft.quotationNo && !currentSrfDraft.srfNo) srfDevices = quotationDevicesForServiceMode(srfDevices, mode);
      srfDevices = srfDevices.map(function(device) {
        return Object.assign({}, device, { serviceAt: mode === "Both" ? device.serviceAt : mode });
      });
      currentSrfDraft = Object.assign(currentSrfDraft || {}, { serviceMode: mode });
      document.querySelector("#srfForm .deviceGrid").innerHTML = renderDeviceInputs();
      const dcReferenceField = document.getElementById("srfDcReferenceField");
      if (dcReferenceField) dcReferenceField.style.display = mode === "Onsite" ? "none" : "";
      const addButton = document.querySelector("#srfForm .deviceAddButton");
      if (addButton) addButton.disabled = false;
    }

    function quotationDevicesForServiceMode(devices, mode) {
      if (!['Onsite','Both'].includes(mode)) return devices.flatMap(device=>{
        if (!device.quotationGrouped) return [device];
        return Array.from({length:Math.max(1,Math.round(Number(device.quantity) || 1))},()=>Object.assign({},device,{quantity:1,quotationGrouped:false}));
      });
      const grouped=new Map(), result=[];
      devices.forEach(device=>{
        if (device.quotationItemIndex == null) {result.push(device);return;}
        const key=JSON.stringify([device.quotationItemIndex,mode==='Both' ? device.serviceAt : '',...['nomenclature','make','model','serialNo','idNo','range','scope','remarks','accessories'].map(field=>device[field] || '')]);
        const existing=grouped.get(key);
        if(existing){existing.quantity+=Number(device.quantity || 1);existing.quotationGrouped=true;}
        else {const row=Object.assign({},device,{quantity:Number(device.quantity || 1)});grouped.set(key,row);result.push(row);}
      });
      return result;
    }

    function handleDeviceServiceAtChange(index) {
      srfDevices = collectDeviceInputs();
      currentSrfDraft = Object.assign(currentSrfDraft || {}, { serviceMode: "Both" });
      document.querySelector("#srfForm .deviceGrid").innerHTML = renderDeviceInputs();
      const input = document.getElementById("device_" + index + "_nomenclature");
      if (input) input.focus({ preventScroll: true });
    }

    function renderSrfQuotationReference() {
      const sourceQuotationNo = currentSrfDraft && currentSrfDraft.quotationNo || "";

      if (!sourceQuotationNo) {
        return "";
      }

      const quoteRecord = currentQuotationDraft && currentQuotationDraft.quotationNo === sourceQuotationNo
        ? currentQuotationDraft
        : null;
      const items = normalizeQuotationItems({
        items: currentSrfDraft && currentSrfDraft.sourceQuotationItems || quoteRecord && quoteRecord.items || []
      });
      const discountPercent = currentSrfDraft && currentSrfDraft.sourceQuotationDiscountPercent ||
        quoteRecord && quoteRecord.discountPercent ||
        0;

      if (!items.length) {
        return "";
      }

      const totals = currentSrfDraft && currentSrfDraft.sourceQuotationTotals ||
        quotationTotals(items, discountPercent, quoteRecord && quoteRecord.charges, quoteRecord && quoteRecord.roundOffEnabled);
      const hasDiscount = totals.discountPercent > 0 && totals.discountAmount > 0;

      return `
        <section class="quoteReference">
          <div class="quoteReferenceHeader">
            <h3>Quotation Reference</h3>
            <span>${escapeHtml(sourceQuotationNo)} | ${escapeHtml(currentSrfDraft.sourceQuotationType || quoteRecord && quoteRecord.type || "")}</span>
          </div>
          <div class="tableWrap">
            <table class="deviceTable">
              <thead>
                <tr>
                  <th>Sl.No.</th>
                  <th>Item Description</th>
                  <th>Scope</th>
                  <th>Range / Model</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${items.map(function(item, index) {
                  return `
                    <tr>
                      <td>${index + 1}</td>
                      <td>${escapeHtml(quotationInstrumentLabel(item))}</td>
                      <td>${escapeHtml(item.scope)}</td>
                      <td>${escapeHtml(displayValue(item.rangeModel))}</td>
                      <td>${escapeHtml(item.quantity + " " + (item.unitType || "Nos"))}</td>
                      <td>Rs ${escapeHtml(formatCurrency(item.unitPrice))}</td>
                      <td>Rs ${escapeHtml(formatCurrency(item.total || quotationItemTotal(item)))}</td>
                      <td>${escapeHtml(displayValue(item.remarks))}</td>
                    </tr>
                  `;
                }).join("")}
                <tr>
                  <th colspan="6">Total</th>
                  <td colspan="2">Rs ${escapeHtml(formatCurrency(totals.subTotal))}</td>
                </tr>
                ${hasDiscount ? `
                  <tr>
                    <th colspan="6">Discount (${escapeHtml(totals.discountPercent)}%)</th>
                    <td colspan="2">Rs ${escapeHtml(formatCurrency(totals.discountAmount))}</td>
                  </tr>
                  <tr>
                    <th colspan="6">Total after Discount</th>
                    <td colspan="2">Rs ${escapeHtml(formatCurrency(totals.taxableTotal))}</td>
                  </tr>
                ` : ""}
                <tr>
                  <th colspan="6">Grand Total</th>
                  <td colspan="2"><strong>Rs ${escapeHtml(formatCurrency(totals.grandTotal))}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    function renderSrfForm() {
      const isEditing = Boolean(currentSrfDraft && currentSrfDraft.srfNo);
      const backAction = isEditing ? "renderSrfList()" : (currentSrfDraft && currentSrfDraft.quotationNo ? "renderQuotationList()" : "showSrfTypeSelection()");
      const sourceQuotationNo = currentSrfDraft && currentSrfDraft.quotationNo || "";
      const serviceMode = srfServiceMode(currentSrfDraft || { devices: srfDevices });

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${currentSrfDraft && currentSrfDraft.srfNo ? "Edit " + escapeHtml(currentSrfDraft.srfNo) : "Service Request Form"}</h2>
            <p>Search and select a customer, then enter instrument details.</p>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="${backAction}">
            Back
          </button>
        </div>

        ${renderWorkflowBanner("srf", sourceQuotationNo ? "SRF draft from quotation " + sourceQuotationNo : "SRF entry", sourceQuotationNo ? "Quotation customer and item details are pre-filled. Complete the remaining mandatory fields, then use Save & Preview SRF." : "Capture customer, device, and calibration requirements before submission.")}

        <form id="srfForm" onsubmit="event.preventDefault(); saveAndPreviewSrf();">
          <nav class="entryGuide" aria-label="Form sections"><p>Fields marked <span class="requiredMark">*</span> are required. Review your details before saving.</p><button type="button" onclick="focusEntrySection('srfForm', '.srfCustomerGrid')">Customer</button><button type="button" onclick="focusEntrySection('srfForm', '.deviceEditor')">Devices</button><button type="button" onclick="focusEntrySection('srfForm', '.srfChecklist')">Requirements</button></nav>
          <datalist id="customerOptions">
            ${renderCustomerOptions()}
          </datalist>

          <div class="formGrid">
            <section class="srfCustomerGrid">
            <h3 class="srfSectionTitle">Customer details</h3>
            ${sourceQuotationNo ? `
              <label class="field" for="sourceQuotationNo">
                <span class="srfFieldLabel">Quotation No</span>
                <input id="sourceQuotationNo" type="text" value="${escapeHtml(sourceQuotationNo)}" readonly>
              </label>
            ` : ""}

            <label id="srfDcReferenceField" class="field" for="dcReferenceNo" style="${serviceMode === "Onsite" ? "display:none" : ""}">
              <span class="srfFieldLabel">DC Reference No</span>
              <input id="dcReferenceNo" type="text" value="${escapeHtml(currentSrfDraft && currentSrfDraft.dcReferenceNo || "")}">
            </label>

            <label class="field fullSpan" for="customerSearch">
                <span class="customerLookupLabel"><span>Customer Name <span class="requiredMark">*</span></span>${!sourceQuotationNo ? '<button class="inlineTextButton" type="button" aria-haspopup="dialog" onclick="openCustomerOnboardingFromSrf()">Onboard Customer</button>' : ''}</span>
              <input id="customerSearch" type="text" ${sourceQuotationNo ? 'readonly aria-readonly="true"' : 'list="customerOptions"'} placeholder="Search customer name or ID" autocomplete="off" oninput="handleCustomerInput()" value="${escapeHtml(getCustomerSearchValue())}" required>
            </label>

            <label class="field" for="customerId">
                <span class="srfFieldLabel">Customer ID</span>
              <input id="customerId" type="text" readonly>
            </label>

            <label class="field" for="customerPhone">
                <span class="srfFieldLabel">Customer Ph No</span>
              <input id="customerPhone" type="text" readonly>
            </label>

            <label class="field" for="customerEmail">
                <span class="srfFieldLabel">Customer Email</span>
              <input id="customerEmail" type="text" readonly>
            </label>

            <label class="field" for="customerAltPhone">
                <span class="srfFieldLabel">Customer Alt Ph No</span>
              <input id="customerAltPhone" type="text" readonly>
            </label>

            <label class="field" for="customerAltEmail">
                <span class="srfFieldLabel">Customer Alt Email</span>
              <input id="customerAltEmail" type="text" readonly>
            </label>

            <label class="field" for="customerSpocName"><span class="srfFieldLabel">SPOC Name</span><input id="customerSpocName" type="text" readonly></label>
            <label class="field" for="customerSpocEmail"><span class="srfFieldLabel">SPOC Email</span><input id="customerSpocEmail" type="text" readonly></label>
            <label class="field" for="customerSpocPhone"><span class="srfFieldLabel">SPOC Ph No</span><input id="customerSpocPhone" type="text" readonly></label>
            <label class="field" for="customerAlternateSpocName"><span class="fieldLabelWithAction"><span class="srfFieldLabel">Alternate SPOC Name</span><button class="inlineEditButton" type="button" title="Edit alternate SPOC" aria-label="Edit alternate SPOC" onclick="toggleAlternateSpocEdit('srf')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button></span><input id="customerAlternateSpocName" type="text" readonly></label>
            <label class="field" for="customerAlternateSpocEmail"><span class="srfFieldLabel">Alternate SPOC Email</span><input id="customerAlternateSpocEmail" type="text" readonly></label>
            <label class="field" for="customerAlternateSpocPhone"><span class="srfFieldLabel">Alternate SPOC Ph No</span><input id="customerAlternateSpocPhone" type="text" readonly></label>
            <div class="srfAddressGrid">
            <label class="field fullSpan" for="customerAddress">
                <span class="srfFieldLabel">Customer Address</span>
              <textarea id="customerAddress" readonly></textarea>
            </label>

            <div class="srfReportingField">
              <label class="srfFieldLabel" for="reportingAddress">Reporting Address</label>
              <div class="srfReportingControl">
              <textarea id="reportingAddress" required>${escapeHtml(currentSrfDraft && currentSrfDraft.reportingAddress || "")}</textarea>
              </div>
            </div>
              <label class="checkboxOption"><input id="reportingSameAsCustomer" type="checkbox" ${currentSrfDraft && currentSrfDraft.reportingSameAsCustomer === false ? "" : "checked"} onchange="syncReportingAddress()">Same as customer address</label>
            </div>
            </section>
            ${renderSrfQuotationReference()}

            <section class="deviceEditor">
              <div class="srfServiceMode">
                <strong>Service at <span class="requiredMark">*</span></strong>
                <div class="srfServiceModeOptions" role="radiogroup" aria-label="Service at for this SRF">
                  ${["Lab", "Onsite", "Both"].map(function(mode) {
                    return `<label><input type="radio" name="srfServiceMode" value="${mode}" ${srfServiceMode(currentSrfDraft || { devices: srfDevices }) === mode ? "checked" : ""} ${isEditing ? "disabled" : ""} onchange="setSrfServiceMode('${mode}')"> ${mode}</label>`;
                  }).join("")}
                </div>
              </div>
              <div class="deviceHeader">
                <h3>Devices</h3>

              </div>
              <div class="deviceGrid">
                ${renderDeviceInputs()}
              </div>
              <button class="secondaryButton compactButton deviceAddButton" type="button" onclick="addDevice()" ${srfServiceMode(currentSrfDraft || { devices: srfDevices }) ? "" : "disabled"}>Add device</button>
            </section>

            <label class="checkboxOption"><input id="validateBeforeRemoteGeneration" type="checkbox" ${checkedAttr(currentSrfDraft && currentSrfDraft.validateBeforeRemoteGeneration)}>Validate before report generation</label>
            <section class="srfChecklist">
              <h3 class="srfSectionTitle">Calibration requirements</h3>

              <label class="field fullSpan" for="accessories">
                <span class="srfFieldLabel">5.1 Accessories and others (If any) <span class="requiredMark">*</span></span>
                <textarea id="accessories" class="dottedInput" placeholder="Enter accessories or NA" required>${escapeHtml(currentSrfDraft && currentSrfDraft.accessories || "")}</textarea>
              </label>

              <label class="field fullSpan" for="specificInstructions">
                <span class="srfFieldLabel">5.2 Specific Instruction (If any) <span class="requiredMark">*</span></span>
                <textarea id="specificInstructions" class="dottedInput" placeholder="Enter instructions or NA" required>${escapeHtml(currentSrfDraft && currentSrfDraft.specificInstructions || "")}</textarea>
              </label>

              <label class="field fullSpan" for="calibrationAdjustments">
                <span class="srfFieldLabel">5.3 Calibration adjustments to be carried out <span class="requiredMark">*</span></span>
                <textarea id="calibrationAdjustments" class="dottedInput" placeholder="Enter calibration adjustment details or NA" required>${escapeHtml(currentSrfDraft && currentSrfDraft.calibrationAdjustments || "")}</textarea>
              </label>

              <label class="field fullSpan" for="calibrationDueFrequency">
                <span class="srfFieldLabel">5.4 Calibration due date/frequency to be specified <span class="requiredMark">*</span></span>
                <select id="calibrationDueFrequency" onchange="syncSrfFrequency()" required>
                  <option value="">Select</option>
                  <option value="1 Year" ${selectedAttr(currentSrfDraft && currentSrfDraft.calibrationDueFrequency, "1 Year")}>1 Year</option>
                  <option value="6 Months" ${selectedAttr(currentSrfDraft && currentSrfDraft.calibrationDueFrequency, "6 Months")}>6 Months</option>
                  <option value="3 Months" ${selectedAttr(currentSrfDraft && currentSrfDraft.calibrationDueFrequency, "3 Months")}>3 Months</option>
                  <option value="Custom" ${selectedAttr(currentSrfDraft && currentSrfDraft.calibrationDueFrequency, "Custom")}>Custom</option>
                </select>
              </label>
              <label class="field" for="calibrationDueFrequencyCustom">
                <span class="srfFieldLabel">Custom frequency <span class="requiredMark">*</span></span>
                <input id="calibrationDueFrequencyCustom" type="text" placeholder="e.g. 2 Years" value="${escapeHtml(currentSrfDraft && currentSrfDraft.calibrationDueFrequencyCustom || "")}">
              </label>

              <label class="field" for="conformityRequired">
                <span class="srfFieldLabel">5.5 Statement of Conformity Requirements <span class="requiredMark">*</span></span>
                <select id="conformityRequired" onchange="syncAcceptanceBasis()" required>
                  <option value="">Select</option>
                  <option value="Yes" ${selectedAttr(currentSrfDraft && currentSrfDraft.conformityRequired, "Yes")}>YES</option>
                  <option value="No" ${selectedAttr(currentSrfDraft && currentSrfDraft.conformityRequired, "No")}>NO</option>
                </select>
              </label>

              <div id="acceptanceBasis" class="field fullSpan">
                Acceptance criteria basis <span class="requiredMark">*</span>
                <div class="checkboxGroup">
                  <label class="checkboxOption">
                    <input id="decisionRuleCustomerRequirement" name="acceptanceChoice" value="Customer" type="radio" onchange="syncAcceptanceBasis()" ${checkedAttr(srfAcceptanceChoice(currentSrfDraft) === "Customer")}>
                    Accuracy based on Customer Requirement
                  </label>
                  <label class="checkboxOption">
                    <input id="decisionRuleManual" name="acceptanceChoice" value="Manual" type="radio" onchange="syncAcceptanceBasis()" ${checkedAttr(srfAcceptanceChoice(currentSrfDraft) === "Manual")}>
                    Accuracy by Instrument Manual
                  </label>
                  <label class="checkboxOption">
                    <input id="decisionRuleUncertainty" name="acceptanceChoice" value="Uncertainty" type="radio" onchange="syncAcceptanceBasis()" ${checkedAttr(srfAcceptanceChoice(currentSrfDraft) === "Uncertainty")}>
                    Accuracy based on Uncertainty
                  </label>
                  <label class="checkboxOption"><input id="acceptanceCustom" name="acceptanceChoice" value="Custom" type="radio" onchange="syncAcceptanceBasis()" ${checkedAttr(srfAcceptanceChoice(currentSrfDraft) === "Custom")}>Custom</label>
                </div>
                <label id="acceptanceCustomField" for="decisionRuleOther">Custom acceptance criteria
                  <textarea id="decisionRuleOther">${escapeHtml(currentSrfDraft && currentSrfDraft.decisionRuleOther || "")}</textarea>
                </label>
              </div>

              <div class="field fullSpan srfDecisionRule">
                <span class="srfFieldLabel">5.5.1 Decision Rule to be mentioned in Coc <span class="requiredMark">*</span></span>
                <strong>If measured readings are within acceptance limit / out of acceptance limit,</strong>
                <div class="checkboxGroup" role="radiogroup" aria-label="Decision rule">
                  ${["Pass/Fail", "Within-acceptance-limt/Out-of-acceptance-limit", "Custom"].map(function(value) {
                    const selected = srfDecisionRuleMode(currentSrfDraft) === "Custom" ? "Custom" : currentSrfDraft && currentSrfDraft.decisionRulePassText;
                    return `<label class="checkboxOption"><input type="radio" name="decisionRuleChoice" value="${value}" ${checkedAttr(selected === value)} onchange="syncSrfDecisionRule()">${value}</label>`;
                  }).join("")}
                </div>
                <div id="decisionRuleCustomField">
                <label for="decisionRulePassText">Custom</label>
                <textarea id="decisionRulePassText" class="dottedInput">${escapeHtml(srfDecisionRuleMode(currentSrfDraft) === "Custom" ? srfDecisionRuleDisplay(currentSrfDraft) : "")}</textarea>
                </div>
              </div>

              <div class="field">
                <span class="srfFieldLabel">Capacity of calibration is as per NABL scope <span class="requiredMark">*</span></span>
                <div class="checkboxGroup">
                  ${["Yes", "No"].map(function(value) { return `<label class="checkboxOption"><input ${value === "Yes" ? 'id="capacityNablScope"' : ''} type="radio" name="capacityNablScope" value="${value}" ${checkedAttr(currentSrfDraft && currentSrfDraft.capacityNablScope === value)} onchange="syncSrfCapacity()" required>${value.toUpperCase()}</label>`; }).join("")}
                </div>
              </div>

              <label class="field" id="capacityNoSpecifyField" for="capacityNoSpecify">
                <span class="srfFieldLabel">If NO Specify</span>
                <input id="capacityNoSpecify" class="dottedInput" type="text" value="${escapeHtml(currentSrfDraft && currentSrfDraft.capacityNoSpecify || "")}">
              </label>

              <label class="field" for="reviewedAcceptedByRole">
                <span class="srfFieldLabel">5.6 Reviewed & accepted by <span class="requiredMark">*</span></span>
                <select id="reviewedAcceptedByRole" onchange="syncSrfReviewer()" required>${renderSelectOptions(["TM", "QM", "Custom"], srfReviewerRole(currentSrfDraft), "Select reviewer")}</select>
              </label>
              <label class="field" for="reviewedAcceptedBy">
                <span class="srfFieldLabel">Reviewer name <span class="requiredMark">*</span></span>
                <input id="reviewedAcceptedBy" class="dottedInput" type="text" value="${escapeHtml(currentSrfDraft && currentSrfDraft.reviewedAcceptedBy || "")}" required>
              </label>

              <label class="field" for="receiptCondition">
                <span class="srfFieldLabel">6.1 Condition of the Item on receipt <span class="requiredMark">*</span></span>
                <input id="receiptCondition" class="dottedInput" type="text" value="${escapeHtml(currentSrfDraft && currentSrfDraft.receiptCondition || "")}" required>
              </label>

              <label class="field" for="probableCompletionDate">
                <span class="srfFieldLabel">6.2 Probable date of completion <span class="requiredMark">*</span></span>
                <input id="probableCompletionDate" class="dottedInput" type="date" value="${escapeHtml(currentSrfDraft && currentSrfDraft.probableCompletionDate ? String(currentSrfDraft.probableCompletionDate).slice(0, 10) : "")}" required>
              </label>
            </section>
          </div>

          <div class="formActions">
            <button id="saveSrfPreviewBtn" class="primaryButton compactButton" type="submit">
              Save &amp; Preview SRF
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="${backAction}">
              Cancel
            </button>
          </div>

          <div id="formStatus" class="status" role="status" aria-live="polite"></div>
        </form>
      `);

      fillCustomerFields(selectedCustomer);
      syncReportingAddress();
      syncAcceptanceBasis();
      syncSrfDecisionRule();
      syncSrfCapacity();
      syncSrfReviewer();
      syncSrfFrequency();
      document.getElementById("customerSearch").focus();
    }

    function syncSrfFrequency() {
      const input = document.getElementById("calibrationDueFrequencyCustom");
      if (!input) return;
      const isCustom = formValue("calibrationDueFrequency") === "Custom";
      input.disabled = !isCustom;
      input.required = isCustom;
    }

    function srfFrequencyDisplay(record) {
      return record.calibrationDueFrequency === "Custom" ? "Custom: " + (record.calibrationDueFrequencyCustom || "—") : record.calibrationDueFrequency;
    }

    function srfReviewerRole(record) {
      if (record && record.reviewedAcceptedByRole) return record.reviewedAcceptedByRole;
      const name = record && record.reviewedAcceptedBy || "";
      return name === "Vinay BC" ? "TM" : name === "Chitra P" ? "QM" : name ? "Custom" : "";
    }

    function syncSrfReviewer() {
      const role = formValue("reviewedAcceptedByRole");
      const input = document.getElementById("reviewedAcceptedBy");
      if (!input) return;
      if (input.dataset.previousRole === "Custom") input.dataset.customName = input.value;
      if (role === "TM") input.value = "Vinay BC";
      else if (role === "QM") input.value = "Chitra P";
      else if (role === "Custom" && input.dataset.previousRole && input.dataset.previousRole !== "Custom") input.value = input.dataset.customName || "";
      input.readOnly = role !== "Custom";
      input.style.background = input.readOnly ? "#f1f3f5" : "";
      input.dataset.previousRole = role;
    }

    function syncReportingAddress() {
      const same = document.getElementById("reportingSameAsCustomer");
      const address = document.getElementById("reportingAddress");
      if (!same || !address) return;
      address.readOnly = same.checked;
      if (same.checked) address.value = formValue("customerAddress");
      address.style.background = same.checked ? "#f1f3f5" : "";
    }

    function srfDecisionRuleMode(record) {
      if (!record) return "";
      if (record.decisionRulePassText && (record.decisionRuleFailText || !["Pass/Fail", "Within-acceptance-limt/Out-of-acceptance-limit"].includes(record.decisionRulePassText))) return "Custom";
      return record.decisionRuleMode || (record.decisionRulePassText || record.decisionRuleFailText ? "Custom" : "");
    }

    function srfDecisionRuleDisplay(record) {
      if (!record) return "";
      return [record.decisionRulePassText, record.decisionRuleFailText].filter(Boolean).join(" / ");
    }

    function syncSrfDecisionRule() {
      const enabled = formValue("conformityRequired") === "Yes";
      const custom = document.querySelector('input[name="decisionRuleChoice"]:checked')?.value === "Custom";
      const input = document.getElementById("decisionRulePassText");
      input.disabled = !enabled || !custom;
      input.required = enabled && Boolean(custom);
      document.getElementById("decisionRuleCustomField").style.display = enabled && custom ? "" : "none";
      document.querySelector('.srfDecisionRule').classList.toggle('isDisabled', !enabled);
      document.querySelectorAll('input[name="decisionRuleChoice"]').forEach(function(radio) {
        radio.disabled = !enabled;
        radio.required = enabled;
      });
    }

    function syncSrfCapacity() {
      const no = document.querySelector('input[name="capacityNablScope"]:checked')?.value === "No";
      document.getElementById("capacityNoSpecifyField").style.display = no ? "" : "none";
      document.getElementById("capacityNoSpecify").disabled = !no;
      document.getElementById("capacityNoSpecify").required = no;
    }

    function srfAcceptanceChoice(record) {
      if (!record) return "";
      if (record.decisionRuleOther) return "Custom";
      if (record.decisionRuleCustomerRequirement) return "Customer";
      if (record.decisionRuleManual) return "Manual";
      return record.decisionRuleUncertainty ? "Uncertainty" : "";
    }

    function srfAcceptanceDisplay(record) {
      const choice = srfAcceptanceChoice(record);
      return choice === "Custom" ? record.decisionRuleOther : {Customer:"Accuracy based on Customer Requirement",Manual:"Accuracy by Instrument Manual",Uncertainty:"Accuracy based on Uncertainty"}[choice] || "";
    }

    function syncAcceptanceBasis() {
      const enabled = formValue("conformityRequired") === "Yes";
      const basis = document.getElementById("acceptanceBasis");
      if (!basis) return;
      basis.classList.toggle("isDisabled", !enabled);
      basis.querySelectorAll("input").forEach(function(input) {
        input.disabled = !enabled;
        input.required = enabled;
        if (!enabled) input.checked = false;
      });
      const custom = enabled && document.getElementById("acceptanceCustom").checked;
      document.getElementById("decisionRuleOther").disabled = !custom;
      document.getElementById("decisionRuleOther").required = custom;
      document.getElementById("acceptanceCustomField").style.display = custom ? "" : "none";
      syncSrfDecisionRule();
    }

    function findCustomerByText(text) {
      const normalized = String(text || "").trim().toLowerCase();

      if (!normalized) {
        return null;
      }

      return customers.find(function(customer) {
        return customerOptionLabel(customer).toLowerCase() === normalized;
      }) || customers.find(function(customer) {
        return String(customer.name || "").trim().toLowerCase() === normalized;
      }) || customers.find(function(customer) {
        return String(customer.id || "").trim().toLowerCase() === normalized;
      }) || null;
    }

    function handleCustomerInput() {
      if (currentSrfDraft && currentSrfDraft.quotationNo) return;
      const input = document.getElementById("customerSearch");
      const customer = findCustomerByText(input.value);
      selectedCustomer = customer;
      fillCustomerFields(customer);
      syncReportingAddress();
    }

    function fillCustomerFields(customer) {
      const draft = currentSrfDraft || {};
      const fields = {
        customerId: customer && customer.id,
        customerPhone: draft.customerPhone || customer && (customer.spocPhone || customer.phone),
        customerEmail: draft.customerEmail || customer && (customer.spocEmail || customer.email),
        customerAltPhone: draft.customerAltPhone || customer && (customer.alternateSpocPhone || customer.altPhone),
        customerAltEmail: draft.customerAltEmail || customer && (customer.alternateSpocEmail || customer.altEmail),
        customerAddress: draft.customerAddress || customer && customer.address,
        customerSpocName: draft.customerSpocName || customer && customer.spocName,
        customerSpocEmail: draft.customerSpocEmail || customer && (customer.spocEmail || customer.email),
        customerSpocPhone: draft.customerSpocPhone || customer && (customer.spocPhone || customer.phone),
        customerAlternateSpocName: draft.customerAlternateSpocName || customer && customer.alternateSpocName,
        customerAlternateSpocEmail: draft.customerAlternateSpocEmail || customer && (customer.alternateSpocEmail || customer.altEmail),
        customerAlternateSpocPhone: draft.customerAlternateSpocPhone || customer && (customer.alternateSpocPhone || customer.altPhone)
      };

      Object.keys(fields).forEach(function(id) {
        const element = document.getElementById(id);

        if (element) {
          element.value = fields[id] || "";
        }
      });
    }

    function setFormStatus(message, type) {
      const status = document.getElementById("onboardingStatus") || document.getElementById("formStatus");

      if (!status) {
        return;
      }

      status.textContent = message || "";
      status.className = "status" + (type ? " " + type : "");
    }

    function formValue(id) {
      const element = document.getElementById(id);
      return element ? element.value.trim() : "";
    }

    function collectDeviceInputs() {
      return srfDevices.map(function(device, index) {
        return {
          reportDeviceId: device.reportDeviceId || '',
          quotationItemIndex: device.quotationItemIndex,
          quotationGrouped: device.quotationGrouped,
          nomenclature: formValue("device_" + index + "_nomenclature"),
          make: document.getElementById("device_" + index + "_make") ? formValue("device_" + index + "_make") : device.make || "",
          model: document.getElementById("device_" + index + "_model") ? formValue("device_" + index + "_model") : device.model || "",
          serialNo: document.getElementById("device_" + index + "_serialNo") ? formValue("device_" + index + "_serialNo") : device.serialNo || "",
          idNo: document.getElementById("device_" + index + "_idNo") ? formValue("device_" + index + "_idNo") : device.idNo || "",
          range: document.getElementById("device_" + index + "_range") ? formValue("device_" + index + "_range") : device.range || "",
          scope: formValue("device_" + index + "_scope"),
          serviceAt: formValue("device_" + index + "_serviceAt"),
          quantity: document.getElementById("device_" + index + "_quantity") ? Number(formValue("device_" + index + "_quantity")) : Number(device.quantity || 1),
          remarks: document.getElementById("device_" + index + "_remarks") ? formValue("device_" + index + "_remarks") : device.remarks || "",
          accessories: document.getElementById("device_" + index + "_accessories") ? formValue("device_" + index + "_accessories") : device.accessories || ""
        };
      });
    }

    function collectChecklistInputs() {
      const choice = document.querySelector('input[name="decisionRuleChoice"]:checked')?.value || "";
      const decisionMode = choice === "Custom" ? "Custom" : "Standard";
      const decisionTexts = [decisionMode === "Custom" ? formValue("decisionRulePassText") : choice, ""];
      return {
        decisionRuleMode: formValue("conformityRequired") === "Yes" ? decisionMode : "",
        decisionRuleOther: formValue("conformityRequired") === "Yes" && document.getElementById("acceptanceCustom").checked ? formValue("decisionRuleOther") : "",
        validateBeforeRemoteGeneration: document.getElementById("validateBeforeRemoteGeneration").checked,
        reportingAddress: formValue("reportingAddress"),
        reportingSameAsCustomer: Boolean(document.getElementById("reportingSameAsCustomer") && document.getElementById("reportingSameAsCustomer").checked),
        accessories: formValue("accessories"),
        specificInstructions: formValue("specificInstructions"),
        calibrationAdjustments: formValue("calibrationAdjustments"),
        calibrationDueFrequency: formValue("calibrationDueFrequency"),
        calibrationDueFrequencyCustom: formValue("calibrationDueFrequency") === "Custom" ? formValue("calibrationDueFrequencyCustom") : "",
        conformityRequired: formValue("conformityRequired"),
        conformityAcceptanceCriteria: formValue("conformityRequired"),
        decisionRuleManual: Boolean(document.getElementById("decisionRuleManual") && document.getElementById("decisionRuleManual").checked),
        decisionRuleUncertainty: Boolean(document.getElementById("decisionRuleUncertainty") && document.getElementById("decisionRuleUncertainty").checked),
        decisionRuleCustomerRequirement: Boolean(document.getElementById("decisionRuleCustomerRequirement") && document.getElementById("decisionRuleCustomerRequirement").checked),
        decisionRulePassText: formValue("conformityRequired") === "Yes" ? decisionTexts[0] : "",
        decisionRuleFailText: formValue("conformityRequired") === "Yes" ? decisionTexts[1] : "",
        capacityNablScope: document.querySelector('input[name="capacityNablScope"]:checked')?.value || "",
        capacityNoSpecify: document.querySelector('input[name="capacityNablScope"]:checked')?.value === "No" ? formValue("capacityNoSpecify") : "",
        reviewedAcceptedByRole: formValue("reviewedAcceptedByRole"),
        reviewedAcceptedBy: formValue("reviewedAcceptedBy"),
        receiptCondition: formValue("receiptCondition"),
        probableCompletionDate: formValue("probableCompletionDate")
      };
    }

    function validateChecklist(checklist) {
      if (checklist.conformityRequired === "Yes" && !checklist.decisionRulePassText) {
        setFormStatus("Select a decision rule or enter a custom rule.", "error");
        (checklist.decisionRuleMode === "Custom" ? document.getElementById("decisionRulePassText") : document.querySelector('input[name="decisionRuleChoice"]')).focus();
        return false;
      }
      const required = [
        ["accessories", "Accessories and others"],
        ["specificInstructions", "Specific Instruction"],
        ["calibrationAdjustments", "Calibration adjustments"],
        ["calibrationDueFrequency", "Calibration due date/frequency"],
        ["conformityRequired", "Statement of Conformity Requirements"],
        ["capacityNablScope", "Capacity of calibration as per NABL scope"],
        ["reviewedAcceptedByRole", "Reviewer type"],
        ["reviewedAcceptedBy", "Reviewed & accepted by"],
        ["receiptCondition", "Condition of the Item on receipt"],
        ["probableCompletionDate", "Probable date of completion"]
      ];

      for (let i = 0; i < required.length; i++) {
        const key = required[i][0];
        const label = required[i][1];

        if (!checklist[key]) {
          setFormStatus(label + " is required.", "error");
          document.getElementById(key).focus();
          return false;
        }
      }

      if (checklist.calibrationDueFrequency === "Custom" && !checklist.calibrationDueFrequencyCustom) {
        setFormStatus("Enter the custom calibration frequency.", "error");
        document.getElementById("calibrationDueFrequencyCustom").focus();
        return false;
      }
      if (
        checklist.conformityAcceptanceCriteria === "Yes" &&
        !checklist.decisionRuleManual &&
        !checklist.decisionRuleUncertainty &&
        !checklist.decisionRuleCustomerRequirement && !checklist.decisionRuleOther
      ) {
        setFormStatus("Select an acceptance criterion or enter custom acceptance criteria.", "error");
        (document.getElementById("acceptanceCustom").checked ? document.getElementById("decisionRuleOther") : document.getElementById("decisionRuleManual")).focus();
        return false;
      }

      if (checklist.capacityNablScope === "No" && !checklist.capacityNoSpecify) {
        setFormStatus("Specify details when NABL scope capacity is No.", "error");
        document.getElementById("capacityNoSpecify").focus();
        return false;
      }

      return true;
    }

    function preserveSrfFormState() {
      const customerText = formValue("customerSearch");
      selectedCustomer = findCustomerByText(customerText) || selectedCustomer;
      srfDevices = collectDeviceInputs();
      currentSrfDraft = Object.assign(
        currentSrfDraft || {},
        collectChecklistInputs()
      );
    }

    function addDevice() {
      preserveSrfFormState();
      srfDevices.push(emptyDevice());
      document.querySelector("#srfForm .deviceGrid").innerHTML = renderDeviceInputs();
      const input = document.getElementById("device_" + (srfDevices.length - 1) + "_nomenclature");
      input.focus({ preventScroll: true });
      input.closest(".deviceCard").scrollIntoView({ block: "nearest" });
    }

    function confirmAction(options) {
      return new Promise(function(resolve) {
        if (document.getElementById("actionConfirmationDialog")) { resolve(false); return; }
        const dialog = document.createElement("dialog");
        dialog.id = "actionConfirmationDialog";
        dialog.className = "confirmationDialog noPrint";
        dialog.setAttribute("aria-labelledby", "actionConfirmationTitle");
        dialog.setAttribute("aria-describedby", "actionConfirmationMessage");
        dialog.innerHTML = `<div class="confirmationDialogHeader"><span class="confirmationDialogIcon" aria-hidden="true">${options.danger ? "−" : "✓"}</span><h2 id="actionConfirmationTitle">${escapeHtml(options.title)}</h2></div><p id="actionConfirmationMessage">${escapeHtml(options.message)}</p><div class="confirmationDialogActions"><button type="button" class="secondaryButton" data-action="cancel" autofocus>Cancel</button><button type="button" class="primaryButton ${options.danger ? "dangerButton" : ""}" data-action="confirm">${escapeHtml(options.confirmLabel || "Confirm")}</button></div>`;
        const previousFocus = document.activeElement;
        let confirmed = false;
        dialog.querySelector('[data-action="cancel"]').onclick = function() { dialog.close(); };
        dialog.querySelector('[data-action="confirm"]').onclick = function() { confirmed = true; dialog.close(); };
        dialog.addEventListener("close", function() {
          dialog.remove();
          if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
          resolve(confirmed);
        }, { once: true });
        document.body.appendChild(dialog);
        dialog.showModal();
      });
    }

    async function removeDevice(index) {
      if (srfDevices.length <= 1) return;
      const quotationNote = currentSrfDraft && currentSrfDraft.quotationNo
        ? "\n\nThis SRF was created from quotation " + currentSrfDraft.quotationNo + ". Removing this device will not update the quotation."
        : "";
      if (!await confirmAction({ title: "Remove device " + (index + 1) + "?", message: "This device will be removed from the SRF." + quotationNote + "\n\nThe removal will be saved when you choose Save & Preview SRF.", confirmLabel: "Remove device", danger: true })) return;
      preserveSrfFormState();
      const scrollTop = window.scrollY;
      srfDevices.splice(index, 1);
      document.querySelector("#srfForm .deviceGrid").innerHTML = renderDeviceInputs();
      window.scrollTo({ top: scrollTop, behavior: "instant" });
    }

    function collectSrfForm() {
      const customerText = formValue("customerSearch");
      selectedCustomer = selectedCustomer || findCustomerByText(customerText);

      if (!selectedCustomer) {
        setFormStatus("Select a customer from the list.", "error");
        document.getElementById("customerSearch").focus();
        return null;
      }

      const serviceMode = document.querySelector('input[name="srfServiceMode"]:checked');
      if (!serviceMode) {
        setFormStatus("Select Lab, Onsite or Both for Service at.", "error");
        return null;
      }
      const devices = collectDeviceInputs();
      const checklist = collectChecklistInputs();
      const draft = {
        srfNo: currentSrfDraft && currentSrfDraft.srfNo || "",
        createdAt: currentSrfDraft && currentSrfDraft.createdAt || "",
        createdBy: currentSrfDraft && currentSrfDraft.createdBy || "",
        decisionRuleOther: checklist.decisionRuleOther,
        reportingAddress: checklist.reportingAddress,
        reportingSameAsCustomer: checklist.reportingSameAsCustomer,
        sourceQuotationItems: currentSrfDraft && currentSrfDraft.sourceQuotationItems,
        sourceQuotationTotals: currentSrfDraft && currentSrfDraft.sourceQuotationTotals,
        sourceQuotationDiscountPercent: currentSrfDraft && currentSrfDraft.sourceQuotationDiscountPercent,
        sourceQuotationType: currentSrfDraft && currentSrfDraft.sourceQuotationType,
        quotationNo: currentSrfDraft && currentSrfDraft.quotationNo || "",
        dcReferenceNo: formValue("dcReferenceNo"),
        serviceMode: serviceMode.value,
        type: Array.from(new Set(devices.map(function(device) { return device.scope; }))).join(" / "),
        customerName: selectedCustomer.name,
        customerId: selectedCustomer.id,
        customerPhone: formValue("customerPhone") || selectedCustomer.phone,
        customerEmail: formValue("customerEmail") || selectedCustomer.email,
        customerAltPhone: formValue("customerAlternateSpocPhone") || formValue("customerAltPhone") || selectedCustomer.altPhone,
        customerAltEmail: formValue("customerAlternateSpocEmail") || formValue("customerAltEmail") || selectedCustomer.altEmail,
        customerAddress: formValue("customerAddress") || selectedCustomer.address,
        customerSpocName: formValue("customerSpocName"),
        customerSpocEmail: formValue("customerSpocEmail"),
        customerSpocPhone: formValue("customerSpocPhone"),
        customerAlternateSpocName: formValue("customerAlternateSpocName"),
        customerAlternateSpocEmail: formValue("customerAlternateSpocEmail"),
        customerAlternateSpocPhone: formValue("customerAlternateSpocPhone"),
        devices: devices,
        nomenclature: devices[0] ? devices[0].nomenclature : "",
        make: devices[0] ? devices[0].make : "",
        model: devices[0] ? devices[0].model : "",
        serialNo: devices[0] ? devices[0].serialNo : "",
        idNo: devices[0] ? devices[0].idNo : "",
        range: devices[0] ? devices[0].range : "",
        accessories: checklist.accessories,
        validateBeforeRemoteGeneration: checklist.validateBeforeRemoteGeneration,
        specificInstructions: checklist.specificInstructions,
        calibrationAdjustments: checklist.calibrationAdjustments,
        calibrationDueFrequency: checklist.calibrationDueFrequency,
        calibrationDueFrequencyCustom: checklist.calibrationDueFrequencyCustom,
        conformityRequired: checklist.conformityRequired,
        conformityAcceptanceCriteria: checklist.conformityAcceptanceCriteria,
        decisionRuleManual: checklist.decisionRuleManual,
        decisionRuleUncertainty: checklist.decisionRuleUncertainty,
        decisionRuleCustomerRequirement: checklist.decisionRuleCustomerRequirement,
        decisionRulePassText: checklist.decisionRulePassText,
        decisionRuleMode: checklist.decisionRuleMode,
        decisionRuleFailText: checklist.decisionRuleFailText,
        capacityNablScope: checklist.capacityNablScope,
        capacityNoSpecify: checklist.capacityNoSpecify,
        reviewedAcceptedByRole: checklist.reviewedAcceptedByRole,
        reviewedAcceptedBy: checklist.reviewedAcceptedBy,
        receiptCondition: checklist.receiptCondition,
        probableCompletionDate: checklist.probableCompletionDate,
        status: "Draft"
      };

      for (let deviceIndex = 0; deviceIndex < devices.length; deviceIndex++) {
        const device = devices[deviceIndex];
        const requiredFields = device.serviceAt === "Onsite"
          ? [["nomenclature", "Instrument name"], ["quantity", "Quantity"], ["scope", "Scope"], ["serviceAt", "Service at"]]
          : [["nomenclature", "Nomenclature"], ["make", "Make"], ["model", "Model"], ["serialNo", "Serial No"], ["idNo", "Id No"], ["range", "Range"], ["scope", "Scope"], ["serviceAt", "Service at"]];

        for (let i = 0; i < requiredFields.length; i++) {
          const key = requiredFields[i][0];
          const label = requiredFields[i][1];

          if (!device[key]) {
            setFormStatus("Device " + (deviceIndex + 1) + ": " + label + " is required.", "error");
            document.getElementById("device_" + deviceIndex + "_" + key).focus();
            return null;
          }
        }
      }

      if (draft.srfNo && new Set(devices.map(function(device) { return device.scope + "|" + device.serviceAt; })).size > 1) {
        setFormStatus("An existing SRF must contain one service and scope combination.", "error");
        return null;
      }
      if (!validateChecklist(checklist)) {
        return null;
      }

      srfDevices = devices;

      return draft;
    }

    async function saveAndPreviewSrf() {
      const form = document.getElementById("srfForm");
      if (!form || !form.reportValidity()) return;
      const draft = collectSrfForm();
      if (!draft) return;
      currentSrfDraft = draft;
      await submitCurrentSrf(true);
    }

    function showSavedSrfPreview(index) {
      currentSrfDraft = savedSrfPreviewRecords[index];
      renderSrfReview(currentSrfDraft);
    }

    function previewSrf() {
      const draft = collectSrfForm();

      if (!draft) {
        return;
      }

      currentSrfDraft = draft;
      renderSrfReview(draft);
    }

    function srfValidationTag(record) {
      return ""; // Temporarily ignored; retain the stored flag for future report workflows.
    }

    function renderSrfReview(record) {
      const isSubmitted = Boolean(record.srfNo) && record.status !== "Draft";

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${isSubmitted ? "Saved SRF Preview" : "Preview SRF"}</h2>
            <p>${isSubmitted ? "Your changes have been saved. Use PDF Preview to inspect the printable format." : "Review the request before saving. Use PDF Preview to inspect the printable format."}</p>
          </div>
          <div class="panelActions">
            <button class="secondaryButton compactButton" type="button" onclick="showSrfPdfPreviewFromDraft()">
              PDF Preview
            </button>
            ${isSubmitted ? `
              <button class="secondaryButton compactButton" type="button" onclick="loadSRF()">
                Back to SRF List
              </button>
            ` : `
              <button class="secondaryButton compactButton" type="button" onclick="editCurrentSrf()">
                Edit
              </button>
              <button id="submitSrfBtn" class="primaryButton compactButton" type="button" onclick="submitCurrentSrf()">
                ${record.srfNo ? "Save changes" : "Submit SRF"}
              </button>
            `}
          </div>
        </div>

        ${isSubmitted && savedSrfPreviewRecords.length > 1 && savedSrfPreviewRecords.some(function(saved) { return saved.srfNo === record.srfNo; }) ? `<div class="panelActions" style="margin-bottom:12px">${savedSrfPreviewRecords.map(function(saved, index) { return `<button type="button" class="secondaryButton compactButton" onclick="showSavedSrfPreview(${index})">${escapeHtml(saved.type)} · ${escapeHtml(saved.srfNo)}</button>`; }).join("")}</div>` : ""}
        ${renderWorkflowBanner("srf", isSubmitted ? "Submitted SRF" : "SRF preview", record.quotationNo ? "This SRF is linked to quotation " + record.quotationNo + "." : "Review the service request details before saving the SRF.")}

        <div class="reviewGrid">
          ${renderField("SRF No", record.srfNo || "Draft")}
          ${record.quotationNo ? renderField("Quotation No", record.quotationNo) : ""}
          ${srfHasLabDevices(record) ? renderField("DC Reference No", record.dcReferenceNo) : ""}
          ${renderField("Scope", record.type)}
          ${renderField("Service at", srfServiceSummary(record))}
          ${renderField("Reporting Address", record.reportingAddress || record.customerAddress, "fullSpan")}
          ${!record.srfNo ? renderField("SRFs to create", srfCombinationGroups(record).length + " SRF(s), grouped by Service at and Scope. Every SRF remains linked to quotation " + (record.quotationNo || "—") + ".", "fullSpan") : ""}
          ${renderField("Customer Name", record.customerName)}
          ${renderField("Customer ID", record.customerId)}
          ${renderField("Customer Ph No", record.customerPhone)}
          ${renderField("Customer Email", record.customerEmail)}
          ${renderField("Customer Alt Ph No", record.customerAltPhone)}
          ${renderField("Customer Alt Email", record.customerAltEmail)}
          ${renderField("Customer Address", record.customerAddress, "fullSpan")}
          ${renderField("SPOC Name", record.customerSpocName)}
          ${renderField("SPOC Email", record.customerSpocEmail || record.customerEmail)}
          ${renderField("SPOC Ph No", record.customerSpocPhone || record.customerPhone)}
          ${renderField("Alternate SPOC Name", record.customerAlternateSpocName)}
          ${renderField("Alternate SPOC Email", record.customerAlternateSpocEmail || record.customerAltEmail)}
          ${renderField("Alternate SPOC Ph No", record.customerAlternateSpocPhone || record.customerAltPhone)}
          ${renderField("Status", record.status || "Draft")}
        </div>

        <h3 class="pdfSectionTitle">Devices</h3>
        <div class="tableWrap">
          ${srfDeviceTable(record, "deviceTable")}
        </div>

        ${srfValidationTag(record)}
        <h3 class="pdfSectionTitle">Calibration Requirements</h3>
        <div class="reviewGrid">
          ${renderField("Accessories and others", record.accessories, "fullSpan")}
          ${renderField("Specific Instruction", record.specificInstructions, "fullSpan")}
          ${renderField("Calibration adjustments", record.calibrationAdjustments, "fullSpan")}
          ${renderField("Calibration due date/frequency", srfFrequencyDisplay(record))}
          ${renderField("Statement of Conformity Requirements", record.conformityRequired)}
          ${record.conformityRequired === "Yes" ? renderField("Acceptance criteria basis", srfAcceptanceDisplay(record), "fullSpan") : ""}
          ${record.conformityRequired === "Yes" ? renderField("5.5.1 Decision Rule to be mentioned in Coc", srfDecisionRuleDisplay(record), "fullSpan") : ""}
          ${renderField("Capacity as per NABL scope", record.capacityNablScope)}
          ${record.capacityNablScope === "No" ? renderField("If NO Specify", record.capacityNoSpecify) : ""}
          ${renderField("Reviewed & accepted by", record.reviewedAcceptedBy)}
          ${renderField("Condition of the Item on receipt", record.receiptCondition)}
          ${renderField("Probable date of completion", formatDateOnly(record.probableCompletionDate))}
        </div>
      `);
    }

    function editCurrentSrf() {
      const draft = currentSrfDraft;

      if (!draft) {
        showSrfTypeSelection();
        return;
      }

      activeSrfType = draft.type;
      selectedCustomer = customers.find(function(customer) {
        return customer.name === draft.customerName && customer.id === draft.customerId;
      }) || {
        name: draft.customerName,
        id: draft.customerId,
        phone: draft.customerPhone,
        email: draft.customerEmail,
        altPhone: draft.customerAltPhone,
        altEmail: draft.customerAltEmail,
        address: draft.customerAddress,
        spocName: draft.customerSpocName,
        spocEmail: draft.customerSpocEmail,
        spocPhone: draft.customerSpocPhone,
        alternateSpocName: draft.customerAlternateSpocName,
        alternateSpocEmail: draft.customerAlternateSpocEmail,
        alternateSpocPhone: draft.customerAlternateSpocPhone
      };
      srfDevices = normalizeDevices(draft);

      if (!srfDevices.length) {
        srfDevices = [emptyDevice()];
      }

      renderSrfForm();

      document.getElementById("customerSearch").value = customerOptionLabel(selectedCustomer);
      fillCustomerFields(selectedCustomer);
    }

    async function submitCurrentSrf(previewAfterSave) {
      if (!currentSrfDraft) {
        return;
      }

      const button = document.getElementById(previewAfterSave ? "saveSrfPreviewBtn" : "submitSrfBtn");
      if (!button || button.disabled) return;
      const wasUpdate = Boolean(currentSrfDraft.srfNo);
      const groupCount = srfCombinationGroups(currentSrfDraft).length;
      const action = currentSrfDraft.srfNo ? "Save changes to " + currentSrfDraft.srfNo : "Create " + groupCount + " SRF(s), grouped by service and scope";
      const quotationNote = currentSrfDraft.quotationNo ? "\n\nThe quotation's device information will not be changed." : "";
      button.disabled = true;
      const confirmed = await confirmAction({ title: currentSrfDraft.srfNo ? "Save SRF changes?" : "Save service request?", message: action + " and open the saved preview." + quotationNote, confirmLabel: "Save & Preview" });
      if (!confirmed) { button.disabled = false; return; }
      const buttonText = button.textContent;
      button.textContent = "Saving...";

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            button.disabled = false;
            button.textContent = buttonText;
            alert((response && response.message) || "Unable to submit SRF.");
            return;
          }

          const saved = response.records || [response.record];
          currentSrfDraft = response.record;
          saved.forEach(function(record) {
            srfRecords = srfRecords.filter(function(existing) { return existing.srfNo !== record.srfNo; });
            srfRecords.unshift(record);
          });
          if (response.record.quotationNo) {
            const quote = quotationRecords.find(function(record) { return record.quotationNo === response.record.quotationNo; });
            const numbers = (quote && quote.srfNo || "").split(",").map(function(no) { return no.trim(); }).filter(Boolean);
            updateQuotationRecordSrf(response.record.quotationNo, Array.from(new Set(numbers.concat(saved.map(function(record) { return record.srfNo; })))).join(", "));
          }
          savedSrfPreviewRecords = saved;
          alert(saved.length + " SRF(s) " + (wasUpdate ? "updated" : "created") + " against quotation " + (response.record.quotationNo || "—") + ".");
          showSrfPdfPreview(saved, "submitted");
        })
        .withFailureHandler(function() {
          button.disabled = false;
          button.textContent = buttonText;
          alert("Unable to contact the server. Try again.");
        })
        .createSRF(currentSrfDraft, getSessionToken());
    }

    function renderSrfSubmitted(record) {
      setContent(`
        <div class="moduleDetail">
          <div>
            <div class="moduleBadge">SRF</div>
            ${renderWorkflowBanner("srf", "SRF saved", record.quotationNo ? "Quotation " + record.quotationNo + " is linked to this SRF." : "This service request has been recorded.")}
            <h2>${escapeHtml(record.srfNo)} submitted</h2>
            <p>The service request has been saved to the SRF sheet.</p>
            <div class="formActions" style="justify-content:center;">
              <button class="primaryButton compactButton" type="button" onclick="showSrfPdfPreviewFromDraft()">
                PDF Preview
              </button>
              ${record.quotationNo ? `
                <button class="secondaryButton compactButton" type="button" onclick="loadQuotations()">
                  Back to Quotations
                </button>
              ` : ""}
              <button class="secondaryButton compactButton" type="button" onclick="loadSRF()">
                Back to SRF List
              </button>
              <button class="secondaryButton compactButton" type="button" onclick="showSrfTypeSelection()">
                Add Another
              </button>
            </div>
          </div>
        </div>
      `);
    }

    function showSrfPdfPreviewFromList(index) {
      const record = srfRecords[index];

      if (!record) {
        return;
      }

      showSrfPdfPreview(record, "list");
    }

    function showSrfPdfPreviewFromDraft() {
      if (!currentSrfDraft) {
        return;
      }

      showSrfPdfPreview(currentSrfDraft, currentSrfDraft.srfNo && currentSrfDraft.status !== "Draft" ? "submitted" : "review");
    }

    function goBackFromPdf() {
      if (pdfBackMode === "review" && currentSrfDraft) {
        renderSrfReview(currentSrfDraft);
        return;
      }

      if (pdfBackMode === "submitted" && currentSrfDraft) {
        renderSrfSubmitted(currentSrfDraft);
        return;
      }

      if (pdfBackMode === "quote") {
        renderQuotationList();
        return;
      }

      renderSrfList();
    }

    function editSrfFromPdf() {
      if (!currentPdfRecord) return;
      currentSrfDraft = Object.assign({}, currentPdfRecord, {
        devices: normalizeDevices(currentPdfRecord).map(function(device) { return Object.assign({}, device); }),
        status: "Draft"
      });
      editCurrentSrf();
    }

    function srfReviewerDisplay(record) {
      const role = srfReviewerRole(record);
      const title = role === "TM" ? "Technical Manager" : role === "QM" ? "Quality Manager" : "";
      return displayValue(record.reviewedAcceptedBy) + (title ? " (" + title + ")" : "");
    }

    function showSrfPdfPreview(recordOrRecords, backMode, referenceHost) {
      const records = Array.isArray(recordOrRecords) ? recordOrRecords : [recordOrRecords];
      if(!referenceHost) currentPdfRecord = records[0];
      if(!referenceHost) pdfBackMode = backMode || "list";

      const render = referenceHost ? html=>{referenceHost.innerHTML=html;referenceHost.querySelectorAll(".panelHeader").forEach(el=>el.remove());} : setContent;
      render(`
        <div class="panelHeader noPrint">
          <div>
            <h2>SRF PDF Preview</h2>
            <p>${records.length} SRF document(s) are shown one after another. Use print to save them as one PDF.</p>
          </div>
          <div class="panelActions">
            ${records.length === 1 ? `<button class="secondaryButton compactButton" type="button" onclick="editSrfFromPdf()">Edit SRF</button>` : ""}
            <button class="primaryButton compactButton" type="button" onclick="printCurrentPdf()">
              Print / Save PDF
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="goBackFromPdf()">
              Back
            </button>
          </div>
        </div>

        ${records.map(function(record) { return `
        <article class="pdfSheet srfPdf">
          <header class="quotationPdfHeader">
            <img class="pdfLogo" src="${escapeHtml(LOGO_URL)}" alt="${escapeHtml(COMPANY_INFO.name || APP_NAME)} logo">
            <div class="quotationBrand">
              <h2>${escapeHtml(COMPANY_INFO.name || APP_NAME)}</h2>
              <p>${escapeHtml(COMPANY_INFO.address || "")}</p>
              <p>${escapeHtml(COMPANY_INFO.contact || "")}</p>
            </div>
            <div style="flex:0 0 auto;text-align:left;font-size:10px;line-height:1.6;font-weight:700;white-space:nowrap">Issue No : 02<br>Issue Date : 02.09.2024<br>Revision No : 01<br>Revision Date : 01.12.2025</div>
          </header>

          <div class="srfDocumentTitle"><span>SERVICE REQUEST FORM</span><span>${escapeHtml(record.type || "Draft")} · ${escapeHtml(srfServiceSummary(record))}</span></div>

          <section>
            <h3 class="pdfSectionTitle">SRF Details</h3>
            <table class="pdfMetaTable">
              <tbody>
                <tr>
                  <th>SRF No.</th>
                  <td>${escapeHtml(record.srfNo || "Draft")}</td>
                  <th>Date</th>
                  <td>${escapeHtml(formatDate(record.createdAt))}</td>
                </tr>
                ${record.quotationNo ? `
                  <tr>
                    <th>Quotation No.</th>
                    <td colspan="3">${escapeHtml(record.quotationNo)}</td>
                  </tr>
                ` : ""}
                ${srfHasLabDevices(record) ? `<tr><th>DC Reference No.</th><td colspan="3">${escapeHtml(displayValue(record.dcReferenceNo))}</td></tr>` : ""}
              </tbody>
            </table>
          </section>

          <section>
            <h3 class="pdfSectionTitle">Customer Data</h3>
            <table class="pdfMetaTable">
              <tbody>
                <tr>
                  <th>1. Organisation / Company Name & Full Address</th>
                  <td colspan="3">${escapeHtml(displayValue(record.customerName))}<br>${escapeHtml(displayValue(record.customerAddress))}</td>
                </tr>
                <tr>
                  <th>Reporting Name & Address</th>
                  <td colspan="3">${escapeHtml(displayValue(record.customerName))}<br>${escapeHtml(displayValue(record.reportingAddress || record.customerAddress))}</td>
                </tr>
                <tr>
                  <th>2. Telephone</th>
                  <td>${escapeHtml(displayValue(record.customerPhone))}</td>
                  <th>E-mail</th>
                  <td>${escapeHtml(displayValue(record.customerEmail))}</td>
                </tr>
                <tr>
                  <th>3. Contact Person / SPOC</th>
                  <td>${escapeHtml(displayValue(record.customerSpocName))}</td>
                  <th>Mobile Number</th>
                  <td>${escapeHtml(displayValue(record.customerSpocPhone || record.customerPhone))}</td>
                </tr>
                <tr><th>Alternate SPOC</th><td>${escapeHtml(displayValue(record.customerAlternateSpocName))}</td><th>Alternate Contact</th><td>${escapeHtml(displayValue(record.customerAlternateSpocPhone || record.customerAltPhone))}</td></tr>
              </tbody>
            </table>
          </section>

          <section class="srfDeviceSection">
            <h3 class="pdfSectionTitle">4. The following items are submitted for calibration and shall be collected when calibration is completed.</h3>
            ${srfDeviceTable(record, "pdfDeviceTable")}
          </section>

          <section>
            ${srfValidationTag(record)}
            <h3 class="pdfSectionTitle">5. Calibration Requirements</h3>
            <table class="pdfMetaTable">
              <tbody>
                <tr>
                  <th>5.1 Accessories and others (If any)</th>
                  <td colspan="3"><span class="pdfDottedLine">${escapeHtml(displayValue(record.accessories))}</span></td>
                </tr>
                <tr>
                  <th>5.2 Specific Instruction (If any)</th>
                  <td colspan="3"><span class="pdfDottedLine">${escapeHtml(displayValue(record.specificInstructions))}</span></td>
                </tr>
                <tr>
                  <th>5.3 Calibration adjustments to be carried out</th>
                  <td colspan="3"><span class="pdfDottedLine">${escapeHtml(displayValue(record.calibrationAdjustments))}</span></td>
                </tr>
                <tr>
                  <th>5.4 Calibration due date/frequency to be specified</th>
                  <td colspan="3">
                    ${renderPdfCheck("1 Year", record.calibrationDueFrequency === "1 Year")}
                    ${renderPdfCheck("6 Months", record.calibrationDueFrequency === "6 Months")}
                    ${renderPdfCheck("3 Months", record.calibrationDueFrequency === "3 Months")}
                    ${renderPdfCheck("Custom", record.calibrationDueFrequency === "Custom")}
                    ${record.calibrationDueFrequency === "Custom" ? `<span>${escapeHtml(record.calibrationDueFrequencyCustom || "—")}</span>` : ""}
                  </td>
                </tr>
                <tr>
                  <th>5.5 Statement of Conformity Requirements</th>
                  <td colspan="3">${renderPdfCheck("YES", record.conformityRequired === "Yes")}
                    ${renderPdfCheck("NO", record.conformityRequired === "No")}</td>
                </tr>
                ${record.conformityRequired === "Yes" ? `<tr>
                  <th>Acceptance criteria basis</th>
                  <td colspan="3">${escapeHtml(srfAcceptanceDisplay(record))}</td>
                </tr>` : ""}
                ${record.conformityRequired === "Yes" ? `<tr>
                  <th>5.5.1 Decision Rule to be mentioned in Coc</th>
                  <td colspan="3">
                    <strong>If measured readings are within acceptance limit / out of acceptance limit,</strong><br>
                    <span class="pdfDottedLine">${escapeHtml(displayValue(srfDecisionRuleDisplay(record)))}</span>
                  </td>
                </tr>` : ""}
                <tr>
                  <th>5.6 Reviewed & accepted by (TM or QM)</th>
                  <td colspan="3"><span class="pdfDottedLine">${escapeHtml(srfReviewerDisplay(record))}</span></td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h3 class="pdfSectionTitle">FOR BLRTS USE ONLY</h3>
            <table class="pdfMetaTable">
              <tbody>
                <tr>
                  <th>6.1 Condition of the Item on receipt</th>
                  <td colspan="3"><span class="pdfDottedLine">${escapeHtml(displayValue(record.receiptCondition))}</span></td>
                </tr>
                <tr>
                  <th>6.2 Probable date of completion</th>
                  <td colspan="3"><span class="pdfDottedLine">${escapeHtml(formatDate(record.probableCompletionDate))}</span></td>
                </tr>
              </tbody>
            </table>
          </section>

          <div class="pdfNote">
            <strong>Note:</strong>
            <ol>
              <li>BLR Techno Solutions will follow IS/NABL methods to perform calibration.</li>
              <li>
                Capacity of calibration is as per NABL scope
                <span style="font-weight:${record.capacityNablScope === "Yes" ? "800" : "400"}">${renderPdfCheck("YES", record.capacityNablScope === "Yes", true)}</span>
                <span style="font-weight:${record.capacityNablScope === "No" ? "800" : "400"}">${renderPdfCheck("NO", record.capacityNablScope === "No", true)}</span>
                ${record.capacityNablScope === "No" ? `If NO Specify: <span class="pdfDottedLine">${escapeHtml(displayValue(record.capacityNoSpecify))}</span>` : ""}
              </li>
              <li>BLR Techno Solutions(OPC) Pvt.Ltd. has adequate calibrated standards, controlled environment, and trained personnel to meet the calibration requirements.</li>
              <li>BLR Techno Solutions(OPC) Pvt.Ltd. will follow approved calibration methods derived from relevant standards.</li>
            </ol>
          </div>
          <footer class="pdfFooter" style="display:flex;justify-content:flex-end;align-items:flex-end;gap:16px">
            <div>${escapeHtml(record.footerCode || (srfServiceSummary(record) === "Onsite" ? "LAB/7.1/FF/03" : "LAB/7.1/FF/02"))}</div>
          </footer>
        </article>
        `; }).join("")}
      `);
      (referenceHost || document).querySelectorAll(".srfPdf").forEach(paginatePdfSheet);
    }

    function loadEmployees() {
      showLoading("Loading employees", "Please wait while the employee list is refreshed.");

      portalRpc
        .withSuccessHandler(function(data) {
          normalizeEmployeeData(Array.isArray(data) ? data : []);
          employeeFilter.page = 1;
          renderEmployees();
        })
        .withFailureHandler(function() {
          showError("Employees unavailable", "Unable to load employee records right now.", "loadEmployees()");
        })
        .getEmployees(getSessionToken());
    }

    function displayEmployeeHeader(header) {
      const labels = {
        name: "Name",
        user_name: "Name",
        employee_name: "Name",
        email: "Email",
        user_email: "Email",
        email_id: "Email",
        designation: "Designation",
        role: "Role",
        user_role: "Role",
        employee_phone: "Employee Ph No",
        phone: "Employee Ph No",
        aadhaar_number: "Employee Aadhaar Number",
        aadhar_number: "Employee Aadhaar Number",
        date_of_join: "Employee Date of Join",
        doj: "Employee Date of Join",
        date_of_birth: "Employee Date of Birth",
        dob: "Employee Date of Birth",
        status: "Status",
        inactive_at: "Inactive At",
        inactive_by: "Inactive By",
        pass_set: "Password Set Date"
      };
      const key = normalizeKey(header);

      if (labels[key]) {
        return labels[key];
      }

      return String(header || "")
        .replace(/_/g, " ")
        .replace(/\b\w/g, function(letter) {
          return letter.toUpperCase();
        });
    }

    function formatEmployeeCell(header, value) {
      const key = normalizeKey(header);

      if (key === "status" || key === "active_status" || key === "user_status") {
        return String(value || "Active").trim() || "Active";
      }

      if (key === "pass_set" || key.indexOf("date") !== -1 || key.indexOf("_at") !== -1) {
        return formatDate(value);
      }

      return displayValue(value);
    }

    function employeeDateInputValue(value) {
      if (!value) {
        return "";
      }

      const date = new Date(value);

      if (!Number.isNaN(date.getTime())) {
        return date.toISOString().slice(0, 10);
      }

      return String(value || "").slice(0, 10);
    }

    function employeeEmail(record) {
      return getEmployeeValue(record, ["email", "user_email", "email_id"]);
    }

    function employeeStatus(record) {
      return String(getEmployeeValue(record, ["status", "active_status", "user_status"]) || "Active").trim() || "Active";
    }

    function isEmployeeActive(record) {
      return normalizeText(employeeStatus(record)) !== "inactive";
    }

    function renderEmployeeStatusPill(value) {
      const status = String(value || "Active").trim() || "Active";
      const isInactive = normalizeText(status) === "inactive";

      return `<span class="statusPill ${isInactive ? "inactive" : ""}">${escapeHtml(status)}</span>`;
    }

    function renderEmployeeToggle(record) {
      const email = String(employeeEmail(record) || "").trim();
      const isActive = isEmployeeActive(record);

      if (!email) {
        return "-";
      }

      const actionLabel = isActive ? "Deactivate employee" : "Activate employee";
      return `
        <button class="employeeToggle ${isActive ? "active" : "inactive"}" type="button" title="${actionLabel}" aria-label="${actionLabel}" onclick="toggleEmployeeStatus(${escapeHtml(JSON.stringify(email))}, ${isActive ? "false" : "true"}, this)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10M6.3 5.7a8 8 0 1 0 11.4 0"></path></svg>
        </button>
      `;
    }

    function normalizeEmployeeData(data) {
      const rows = Array.isArray(data) ? data : [];
      const headers = (rows[0] || []).map(function(header, index) {
        return String(header || "Column " + (index + 1));
      });
      const visibleIndexes = headers
        .map(function(header, index) {
          return {
            header: header,
            key: normalizeKey(header),
            index: index
          };
        })
        .filter(function(item) {
          const hasDesignation = headers.map(normalizeKey).indexOf("designation") !== -1;

          return ["pass_hash", "password_hash", "password"].indexOf(item.key) === -1 &&
            !(hasDesignation && ["department", "dept"].indexOf(item.key) !== -1);
        });

      employeeColumns = visibleIndexes.map(function(item) {
        return item.header;
      });
      employeeRecords = rows
        .slice(1)
        .map(function(row) {
          const values = visibleIndexes.map(function(item) {
            return row[item.index];
          });
          const byKey = {};

          employeeColumns.forEach(function(header, index) {
            byKey[normalizeKey(header)] = values[index];
          });

          return {
            values: values,
            byKey: byKey,
            searchText: normalizeText(values.join(" "))
          };
        })
        .filter(function(record) {
          return record.values.some(function(value) {
            return String(value || "").trim();
          });
        });
    }

    function getEmployeeValue(record, aliases) {
      for (let i = 0; i < aliases.length; i++) {
        const key = normalizeKey(aliases[i]);

        if (Object.prototype.hasOwnProperty.call(record.byKey, key)) {
          return record.byKey[key];
        }
      }

      return "";
    }

    function employeeRole(record) {
      return getEmployeeValue(record, ["role", "user_role"]);
    }

    function employeeDesignation(record) {
      return getEmployeeValue(record, ["designation", "department", "dept"]);
    }

    function getFilteredEmployeeItems() {
      const search = normalizeText(employeeFilter.search);

      return employeeRecords
        .map(function(record, index) {
          return {
            record: record,
            index: index
          };
        })
        .filter(function(item) {
          const record = item.record;
          const role = String(employeeRole(record) || "").trim();
          const designation = String(employeeDesignation(record) || "").trim();
          const status = employeeStatus(record);

          return (!search || record.searchText.indexOf(search) !== -1) &&
            (!employeeFilter.role || role === employeeFilter.role) &&
            (!employeeFilter.designation || designation === employeeFilter.designation) &&
            (!employeeFilter.status || status === employeeFilter.status);
        });
    }

    function renderEmployeeFilters(filteredCount) {
      const roles = uniqueValues(employeeRecords, employeeRole);
      const designations = uniqueValues(employeeRecords, employeeDesignation);
      const statuses = uniqueValues(employeeRecords, employeeStatus);

      return `
        <div class="filterPanel">
          <div class="filterHeader">
            <strong>Employee Filters</strong>
            <span>${filteredCount} of ${employeeRecords.length} records</span>
          </div>
          <div class="filterGrid">
            <label class="filterField" for="employeeSearchFilter">
              Search
              <input id="employeeSearchFilter" type="search" value="${escapeHtml(employeeFilter.search)}" placeholder="Name, email, role, designation">
            </label>
            <label class="filterField" for="employeeRoleFilter">
              Role
              <select id="employeeRoleFilter">
                ${renderSelectOptions(roles, employeeFilter.role, "All roles")}
              </select>
            </label>
            <label class="filterField" for="employeeDesignationFilter">
              Designation
              <select id="employeeDesignationFilter">
                ${renderSelectOptions(designations, employeeFilter.designation, "All designations")}
              </select>
            </label>
            <label class="filterField" for="employeeStatusFilter">
              Status
              <select id="employeeStatusFilter">
                ${renderSelectOptions(statuses, employeeFilter.status, "All statuses")}
              </select>
            </label>
            <button class="primaryButton compactButton" type="button" onclick="applyEmployeeFilters()">
              Apply
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="clearEmployeeFilters()">
              Clear
            </button>
          </div>
        </div>
      `;
    }

    function applyEmployeeFilters() {
      employeeFilter.search = formValue("employeeSearchFilter");
      employeeFilter.role = formValue("employeeRoleFilter");
      employeeFilter.designation = formValue("employeeDesignationFilter");
      employeeFilter.status = formValue("employeeStatusFilter");
      employeeFilter.page = 1;
      renderEmployees();
    }

    function clearEmployeeFilters() {
      employeeFilter = {
        search: "",
        role: "",
        designation: "",
        status: "",
        page: 1
      };
      renderEmployees();
    }

    function setEmployeePage(page) {
      employeeFilter.page = page;
      renderEmployees();
    }

    function toggleEmployeeStatus(email, shouldBeActive, button) {
      if (!email) {
        return;
      }

      if (button) {
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
      }

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            if (button) {
              button.disabled = false;
              button.removeAttribute("aria-busy");
            }

            alert((response && response.message) || "Unable to update employee status.");
            return;
          }

          loadEmployees();
        })
        .withFailureHandler(function() {
          if (button) {
            button.disabled = false;
            button.removeAttribute("aria-busy");
          }

          alert("Unable to contact the server. Try again.");
        })
        .setEmployeeActiveStatus(email, shouldBeActive, getSessionToken());
    }

    function renderEmployees() {
      const canManageEmployees = CURRENT_HAS_FULL_ACCESS;
      let tableHtml = `
        <div class="emptyState">
          <div>
            <h2>No employees found</h2>
            <p>Add an employee to start building the team directory.</p>
          </div>
        </div>
      `;

      if (employeeRecords.length) {
        const filteredItems = getFilteredEmployeeItems();
        const totalPages = Math.max(Math.ceil(filteredItems.length / PAGE_SIZE), 1);
        employeeFilter.page = clampPage(employeeFilter.page, totalPages);
        const pageSlice = getPageSlice(filteredItems, employeeFilter.page);

        tableHtml = `
          ${renderEmployeeFilters(filteredItems.length)}
          ${filteredItems.length ? `
            <div class="tableWrap">
              <table>
                <thead>
                  <tr>
                    ${employeeColumns.map(function(header) {
                      return `<th>${escapeHtml(displayEmployeeHeader(header))}</th>`;
                    }).join("")}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${pageSlice.rows.map(function(item) {
                    return `
                      <tr>
                        ${item.record.values.map(function(value, index) {
                          const header = employeeColumns[index];
                          const key = normalizeKey(header);

                          if (key === "status" || key === "active_status" || key === "user_status") {
                            return `<td>${renderEmployeeStatusPill(value)}</td>`;
                          }

                          return `<td>${escapeHtml(formatEmployeeCell(header, value))}</td>`;
                        }).join("")}
                        <td><div class="listRowActions">
                          ${renderEmployeeToggle(item.record)}
                          <button class="quotationIconButton" type="button" title="Edit employee" aria-label="Edit employee" onclick="showEditEmployee(${item.index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16zM13.5 6.5l4 4"></path></svg></button>
                        </div></td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
            ${renderPagination(filteredItems.length, employeeFilter.page, "setEmployeePage")}
          ` : `
            <div class="emptyState">
              <div>
                <h2>No matching employees</h2>
                <p>Adjust the highlighted filters to widen the result set.</p>
              </div>
            </div>
          `}
        `;
      }

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>Employees</h2>
          </div>
          ${canManageEmployees ? `
            <button class="primaryButton compactButton" type="button" onclick="showAddEmployee()">
              Add employee
            </button>
          ` : ""}
        </div>
        ${tableHtml}
      `);
    }

    function showAddEmployee() {
      currentEmployeeEditOriginalEmail = "";
      showEmployeeForm(null);
    }

    function showEditEmployee(index) {
      const record = employeeRecords[index];

      if (!record) {
        return;
      }

      currentEmployeeEditOriginalEmail = employeeEmail(record);
      showEmployeeForm(record);
    }

    function showEmployeeForm(record) {
      const isEditing = Boolean(record);
      const name = record ? getEmployeeValue(record, ["name", "user_name", "employee_name"]) : "";
      const email = record ? employeeEmail(record) : "";
      const designation = record ? employeeDesignation(record) : "";
      const phone = record ? getEmployeeValue(record, ["employee_phone", "phone", "phone_no", "mobile", "mobile_no"]) : "";
      const aadhaar = record ? getEmployeeValue(record, ["aadhaar_number", "aadhar_number", "aadhaar", "aadhar"]) : "";
      const dateOfJoin = record ? employeeDateInputValue(getEmployeeValue(record, ["date_of_join", "date_join", "doj", "joining_date"])) : "";
      const dateOfBirth = record ? employeeDateInputValue(getEmployeeValue(record, ["date_of_birth", "dob", "birth_date"])) : "";
      const role = record ? employeeRole(record) : "User";

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${isEditing ? "Edit Employee" : "Employee Onboarding"}</h2>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="loadEmployees()">
            Back
          </button>
        </div>

        <form id="employeeForm" onsubmit="event.preventDefault(); saveEmployee();">
          <div class="formGrid">
            <label class="field" for="empName">
              Name <span class="requiredMark">*</span>
              <input id="empName" type="text" autocomplete="name" value="${escapeHtml(name)}" required>
            </label>

            <label class="field" for="empEmail">
              Email <span class="requiredMark">*</span>
              <input id="empEmail" type="email" autocomplete="email" value="${escapeHtml(email)}" required>
            </label>

            <label class="field" for="empDesignation">
              Designation <span class="requiredMark">*</span>
              <input id="empDesignation" type="text" value="${escapeHtml(designation)}" required>
            </label>

            <label class="field" for="empPhone">
              Employee Ph No <span class="requiredMark">*</span>
              <input id="empPhone" type="tel" autocomplete="tel" value="${escapeHtml(phone)}" required>
            </label>

            <label class="field" for="empAadhaar">
              Employee Aadhaar Number <span class="requiredMark">*</span>
              <input id="empAadhaar" type="text" inputmode="numeric" value="${escapeHtml(aadhaar)}" required>
            </label>

            <label class="field" for="empDateOfJoin">
              Employee Date of Join <span class="requiredMark">*</span>
              <input id="empDateOfJoin" type="date" value="${escapeHtml(dateOfJoin)}" required>
            </label>

            <label class="field" for="empDateOfBirth">
              Employee Date of Birth <span class="requiredMark">*</span>
              <input id="empDateOfBirth" type="date" value="${escapeHtml(dateOfBirth)}" required>
            </label>

            <label class="field" for="empRole">
              Role <span class="requiredMark">*</span>
              <select id="empRole" required>
                <option value="">Select role</option>
                <option value="User" ${selectedAttr(role, "User")}>User</option>
                <option value="Admin" ${selectedAttr(role, "Admin")}>Admin</option>
              </select>
            </label>
          </div>

          <div class="formActions">
            <button id="saveEmployeeBtn" class="primaryButton compactButton" type="submit">
              ${isEditing ? "Update employee" : "Create employee"}
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="loadEmployees()">
              Cancel
            </button>
          </div>

          <div id="formStatus" class="status" role="status" aria-live="polite"></div>
        </form>
      `);
    }

    function saveEmployee() {
      const saveButton = document.getElementById("saveEmployeeBtn");
      const formStatus = document.getElementById("formStatus");
      const isEditing = Boolean(currentEmployeeEditOriginalEmail);
      const obj = {
        originalEmail: currentEmployeeEditOriginalEmail,
        name: document.getElementById("empName").value.trim(),
        email: document.getElementById("empEmail").value.trim(),
        designation: document.getElementById("empDesignation").value.trim(),
        employeePhone: document.getElementById("empPhone").value.trim(),
        aadhaarNumber: document.getElementById("empAadhaar").value.trim(),
        dateOfJoin: document.getElementById("empDateOfJoin").value,
        dateOfBirth: document.getElementById("empDateOfBirth").value,
        role: document.getElementById("empRole").value
      };

      if (
        !obj.name ||
        !obj.email ||
        !obj.designation ||
        !obj.employeePhone ||
        !obj.aadhaarNumber ||
        !obj.dateOfJoin ||
        !obj.dateOfBirth ||
        !obj.role
      ) {
        formStatus.textContent = "All fields are mandatory.";
        formStatus.className = "status error";
        return;
      }

      saveButton.disabled = true;
      saveButton.textContent = isEditing ? "Updating..." : "Creating...";
      formStatus.textContent = "Saving employee...";
      formStatus.className = "status";

      const employeeRunner = portalRpc
        .withSuccessHandler(function(response) {
          if (response && response.success) {
            loadEmployees();
            return;
          }

          saveButton.disabled = false;
          saveButton.textContent = isEditing ? "Update employee" : "Create employee";
          formStatus.textContent = (response && response.message) || "Unable to add employee.";
          formStatus.className = "status error";
        })
        .withFailureHandler(function() {
          saveButton.disabled = false;
          saveButton.textContent = isEditing ? "Update employee" : "Create employee";
          formStatus.textContent = "Unable to contact the server. Try again.";
          formStatus.className = "status error";
        });

      if (isEditing) {
        employeeRunner.updateEmployee(obj, getSessionToken());
        return;
      }

      employeeRunner.addEmployee(obj, getSessionToken());
    }

    function defaultSalaryMonth() {
      const now = new Date();
      return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
    }

    function moneyValue(value) {
      const cleaned = String(value || "").replace(/[^0-9.-]+/g, "");
      const number = Number(cleaned);

      return Number.isFinite(number) ? number : 0;
    }

    function roundMoney(value) {
      return Math.round((Number(value) || 0) * 100) / 100;
    }

    function roundRupees(value) {
      return Math.round(Number(value) || 0);
    }

    function formatRupees(value) {
      return roundRupees(value).toLocaleString("en-IN", {
        maximumFractionDigits: 0
      });
    }

    function numberBelowThousandToWords(value) {
      const ones = [
        "",
        "One",
        "Two",
        "Three",
        "Four",
        "Five",
        "Six",
        "Seven",
        "Eight",
        "Nine",
        "Ten",
        "Eleven",
        "Twelve",
        "Thirteen",
        "Fourteen",
        "Fifteen",
        "Sixteen",
        "Seventeen",
        "Eighteen",
        "Nineteen"
      ];
      const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
      const number = Number(value) || 0;
      const words = [];

      if (number >= 100) {
        words.push(ones[Math.floor(number / 100)] + " Hundred");
      }

      const remainder = number % 100;

      if (remainder >= 20) {
        words.push(tens[Math.floor(remainder / 10)]);

        if (remainder % 10) {
          words.push(ones[remainder % 10]);
        }
      }
      else if (remainder > 0) {
        words.push(ones[remainder]);
      }

      return words.join(" ");
    }

    function rupeesInWords(value) {
      const roundedValue = roundRupees(value);
      let number = Math.abs(roundedValue);

      if (!number) {
        return "Rupees Zero Only";
      }

      const parts = [];
      const crore = Math.floor(number / 10000000);
      number %= 10000000;
      const lakh = Math.floor(number / 100000);
      number %= 100000;
      const thousand = Math.floor(number / 1000);
      number %= 1000;

      if (crore) {
        parts.push(numberBelowThousandToWords(crore) + " Crore");
      }

      if (lakh) {
        parts.push(numberBelowThousandToWords(lakh) + " Lakh");
      }

      if (thousand) {
        parts.push(numberBelowThousandToWords(thousand) + " Thousand");
      }

      if (number) {
        parts.push(numberBelowThousandToWords(number));
      }

      return (roundedValue < 0 ? "Minus " : "") + "Rupees " + parts.join(" ") + " Only";
    }

    function loadSalarySection() {
      if (!CURRENT_HAS_SALARY_ACCESS) { showError('Access denied', 'Salary Slips access is restricted.'); return; }
      showLoading("Loading salary details", "Opening the confidential salary sheet for payslip generation.");

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            showError("Salary details unavailable", (response && response.message) || "Unable to load salary details.", "loadSalarySection()");
            return;
          }

          salaryRecords = response.records || [];
          salaryHistoryRecords = response.history || [];
          salaryMonth = salaryMonth || defaultSalaryMonth();
          currentSalarySlipPayload = null;
          renderSalarySection();
        })
        .withFailureHandler(function() {
          showError("Salary details unavailable", "Unable to contact the server.", "loadSalarySection()");
        })
        .getSalaryEmployees(getSessionToken());
    }

    function salaryEligibleLeaves(record) {
      const gender = normalizeText(record && record.gender);

      if (gender === "f" || gender.indexOf("female") !== -1 || gender.indexOf("woman") !== -1) {
        return 2;
      }

      return 1;
    }

    function inferMonthlyCtc(record) {
      const monthlyCtc = moneyValue(record && record.monthlyCtc);

      if (monthlyCtc > 0) {
        return monthlyCtc;
      }

      const ctc = moneyValue(record && record.ctc);

      if (ctc > 100000) {
        return roundMoney(ctc / 12);
      }

      return ctc;
    }

    function inferAnnualCtc(record) {
      const ctc = moneyValue(record && record.ctc);

      if (ctc > 100000) {
        return ctc;
      }

      const monthlyCtc = inferMonthlyCtc(record);
      return monthlyCtc ? roundMoney(monthlyCtc * 12) : ctc;
    }

    function salaryMonthLabel(monthValue) {
      const parts = String(monthValue || defaultSalaryMonth()).split("-");
      const year = Number(parts[0]);
      const month = Number(parts[1]) - 1;
      const date = new Date(year, month, 1);

      if (Number.isNaN(date.getTime())) {
        return String(monthValue || "");
      }

      return date.toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
      });
    }

    function salaryMonthDays(monthValue) {
      const parts = String(monthValue || defaultSalaryMonth()).split("-");
      const year = Number(parts[0]);
      const month = Number(parts[1]);

      if (!year || !month) {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      }

      return new Date(year, month, 0).getDate();
    }

    function formatSignedRupees(value) {
      const amount = roundRupees(value);

      if (amount < 0) {
        return "- Rs " + formatRupees(Math.abs(amount));
      }

      return "Rs " + formatRupees(amount);
    }

    function calculatePayslip(record, index) {
      const monthValue = formValue("salaryMonthInput") || salaryMonth || defaultSalaryMonth();
      const leavesTaken = Math.max(moneyValue(document.getElementById("salaryLeaves_" + index) && document.getElementById("salaryLeaves_" + index).value), 0);
      const extraWorkingDays = Math.max(moneyValue(document.getElementById("salaryExtra_" + index) && document.getElementById("salaryExtra_" + index).value), 0);
      const eligibleLeaves = salaryEligibleLeaves(record);
      const excessLeaveDays = Math.max(roundMoney(leavesTaken - eligibleLeaves), 0);
      const lopDays = roundMoney(excessLeaveDays - extraWorkingDays);
      const daysInMonth = salaryMonthDays(monthValue);
      const totalWorkingDays = Math.max(roundMoney(daysInMonth - lopDays), 0);
      const monthlyCtc = roundRupees(inferMonthlyCtc(record));
      const annualCtc = roundRupees(inferAnnualCtc(record));
      const dailyRate = daysInMonth ? monthlyCtc / daysInMonth : 0;
      const attendanceAdjustment = roundRupees((totalWorkingDays - daysInMonth) * dailyRate);
      const grossPayable = roundRupees(monthlyCtc + attendanceAdjustment);
      const pf = roundRupees(moneyValue(record && record.pf));
      const esi = roundRupees(moneyValue(record && record.esi));
      const professionalTax = roundRupees(moneyValue(record && record.professionalTax));
      const totalDeductions = roundRupees(pf + esi + professionalTax);
      const netPay = roundRupees(grossPayable - totalDeductions);

      return {
        monthValue: monthValue,
        monthLabel: salaryMonthLabel(monthValue),
        daysInMonth: daysInMonth,
        leavesTaken: leavesTaken,
        extraWorkingDays: extraWorkingDays,
        eligibleLeaves: eligibleLeaves,
        excessLeaveDays: excessLeaveDays,
        lopDays: lopDays,
        totalWorkingDays: totalWorkingDays,
        monthlyCtc: monthlyCtc,
        annualCtc: annualCtc,
        dailyRate: roundRupees(dailyRate),
        attendanceAdjustment: attendanceAdjustment,
        grossPayable: grossPayable,
        pf: pf,
        esi: esi,
        professionalTax: professionalTax,
        totalDeductions: totalDeductions,
        netPay: netPay,
        grossPayInWords: rupeesInWords(grossPayable),
        netPayInWords: rupeesInWords(netPay)
      };
    }

    function salaryEmployeeIdentity(record) {
      return String(
        record && (record.employeeId || record.email || record.rowNumber || record.name) || ""
      ).trim();
    }

    function salaryPayslipKey(monthValue, record) {
      return normalizeKey(String(monthValue || defaultSalaryMonth()) + "|" + salaryEmployeeIdentity(record));
    }

    function salaryHistoryFor(record, monthValue) {
      const key = salaryPayslipKey(monthValue, record);

      return salaryHistoryRecords.find(function(history) {
        return normalizeKey(history && history.key) === key;
      });
    }

    function salaryHistoryValue(history, field, fallback) {
      const value = history && history[field];

      return value === undefined || value === null || value === "" ? fallback : value;
    }

    function formatSalaryHistoryTime(value) {
      const rawValue = String(value || "").trim();

      if (!rawValue) {
        return "";
      }

      const date = new Date(rawValue);

      if (Number.isNaN(date.getTime())) {
        return rawValue;
      }

      return formatDateOnly(date);
    }

    function buildSalarySlipPayload(record, slip) {
      return {
        monthValue: slip.monthValue,
        monthLabel: slip.monthLabel,
        employeeId: record.employeeId || "",
        employeeEmail: record.email || "",
        salaryRowNumber: record.rowNumber || "",
        employeeName: record.name || "",
        designation: record.designation || "",
        gender: record.gender || "",
        bankName: record.bankName || "",
        accountNo: record.accountNo || "",
        annualCtc: slip.annualCtc,
        monthlyCtc: slip.monthlyCtc,
        pf: slip.pf,
        esi: slip.esi,
        professionalTax: slip.professionalTax,
        eligibleLeaves: slip.eligibleLeaves,
        leavesTaken: slip.leavesTaken,
        extraWorkingDays: slip.extraWorkingDays,
        excessLeaveDays: slip.excessLeaveDays,
        lopDays: slip.lopDays,
        daysInMonth: slip.daysInMonth,
        totalWorkingDays: slip.totalWorkingDays,
        attendanceAdjustment: slip.attendanceAdjustment,
        grossPayable: slip.grossPayable,
        totalDeductions: slip.totalDeductions,
        netPay: slip.netPay,
        grossPayInWords: slip.grossPayInWords,
        netPayInWords: slip.netPayInWords
      };
    }

    function salaryHistoryNumber(history, field, fallback) {
      const value = history && history[field];
      const number = Number(String(value === undefined || value === null ? "" : value).replace(/[^0-9.-]+/g, ""));
      return Number.isFinite(number) ? number : (fallback || 0);
    }

    function salarySlipFromHistory(record, history) {
      const fallback = calculatePayslip(record, salaryRecords.indexOf(record));
      return {
        monthValue: history.monthValue || salaryMonth,
        monthLabel: history.monthLabel || salaryMonthLabel(history.monthValue || salaryMonth),
        daysInMonth: salaryHistoryNumber(history, "daysInMonth", fallback.daysInMonth),
        leavesTaken: salaryHistoryNumber(history, "leavesTaken", fallback.leavesTaken),
        extraWorkingDays: salaryHistoryNumber(history, "extraWorkingDays", fallback.extraWorkingDays),
        eligibleLeaves: salaryHistoryNumber(history, "eligibleLeaves", fallback.eligibleLeaves),
        excessLeaveDays: salaryHistoryNumber(history, "excessLeaveDays", fallback.excessLeaveDays),
        lopDays: salaryHistoryNumber(history, "lopDays", fallback.lopDays),
        totalWorkingDays: salaryHistoryNumber(history, "totalWorkingDays", fallback.totalWorkingDays),
        monthlyCtc: salaryHistoryNumber(history, "monthlyCtc", fallback.monthlyCtc),
        annualCtc: salaryHistoryNumber(history, "annualCtc", fallback.annualCtc),
        attendanceAdjustment: salaryHistoryNumber(history, "attendanceAdjustment", fallback.attendanceAdjustment),
        grossPayable: salaryHistoryNumber(history, "grossPayable", fallback.grossPayable),
        pf: salaryHistoryNumber(history, "pf", fallback.pf),
        esi: salaryHistoryNumber(history, "esi", fallback.esi),
        professionalTax: salaryHistoryNumber(history, "professionalTax", fallback.professionalTax),
        totalDeductions: salaryHistoryNumber(history, "totalDeductions", fallback.totalDeductions),
        netPay: salaryHistoryNumber(history, "netPay", fallback.netPay),
        grossPayInWords: history.grossPayInWords || fallback.grossPayInWords,
        netPayInWords: history.netPayInWords || fallback.netPayInWords
      };
    }

    function salarySlipMarkup(record, slip) {
      const adjustmentLabel = slip.attendanceAdjustment > 0
        ? "Extra Working Credit"
        : slip.attendanceAdjustment < 0
          ? "Attendance / LOP Adjustment"
          : "Attendance Adjustment";

      return `
        <article class="pdfSheet salarySlipSheet">
          <header class="salarySlipHeader">
            <div class="salaryBrand">
              <img class="salaryBrandLogo" src="${escapeHtml(LOGO_URL)}" alt="${escapeHtml(COMPANY_INFO.name || APP_NAME)} logo">
              <div class="salaryBrandDetails">
                <h2>${escapeHtml(COMPANY_INFO.name || APP_NAME)}</h2>
                <p>${escapeHtml(COMPANY_INFO.address || "")}</p>
                <p>${escapeHtml(COMPANY_INFO.contact || "")}</p>
              </div>
            </div>
            <div class="salarySlipTitle"><p>Payslip For the Month</p><h2>${escapeHtml(slip.monthLabel)}</h2></div>
          </header>
          <section class="salarySummary">
            <div><h3>Employee Summary</h3><div class="salarySummaryRows">
              <div class="salarySummaryRow"><span>Employee Name</span><span>:</span><strong>${escapeHtml(displayValue(record.name))}</strong></div>
              <div class="salarySummaryRow"><span>Designation</span><span>:</span><strong>${escapeHtml(displayValue(record.designation))}</strong></div>
              <div class="salarySummaryRow"><span>Employee ID</span><span>:</span><strong>${escapeHtml(displayValue(record.employeeId))}</strong></div>
              <div class="salarySummaryRow"><span>Gender</span><span>:</span><strong>${escapeHtml(displayValue(record.gender))}</strong></div>
              <div class="salarySummaryRow"><span>Pay Period</span><span>:</span><strong>${escapeHtml(slip.monthLabel)}</strong></div>
            </div></div>
            <aside class="salaryNetCard"><div class="salaryNetAmount"><strong>Rs ${escapeHtml(formatRupees(slip.netPay))}</strong><span>Employee Net Pay</span></div>
              <div class="salaryNetMeta"><div><span>Paid Days</span><span>:</span><strong>${escapeHtml(slip.totalWorkingDays)}</strong></div><div><span>LOP Days</span><span>:</span><strong>${escapeHtml(slip.lopDays)}</strong></div><div><span>Extra Working Days</span><span>:</span><strong>${escapeHtml(slip.extraWorkingDays)}</strong></div></div>
            </aside>
          </section>
          <div class="salaryInfoStrip"><div>Bank <strong>: ${escapeHtml(displayValue(record.bankName))}</strong></div><div>Account No <strong>: ${escapeHtml(displayValue(record.accountNo))}</strong></div><div>Total Days <strong>: ${escapeHtml(slip.daysInMonth)}</strong></div><div>Eligible Leaves <strong>: ${escapeHtml(slip.eligibleLeaves)}</strong></div><div>Leaves Taken <strong>: ${escapeHtml(slip.leavesTaken)}</strong></div><div>Excess Leave <strong>: ${escapeHtml(slip.excessLeaveDays)}</strong></div></div>
          <section><h3 class="salarySectionHeading">Salary Details</h3><table class="salaryPayTable"><thead><tr><th>Earnings</th><th class="amount">Amount</th><th>Deductions</th><th class="amount">Amount</th></tr></thead><tbody>
            <tr><td>Annual CTC</td><td class="amount">Rs ${escapeHtml(formatRupees(slip.annualCtc))}</td><td>PF Staff Contribution</td><td class="amount">Rs ${escapeHtml(formatRupees(slip.pf))}</td></tr>
            <tr><td>Monthly CTC</td><td class="amount">Rs ${escapeHtml(formatRupees(slip.monthlyCtc))}</td><td>ESI Staff Contribution</td><td class="amount">Rs ${escapeHtml(formatRupees(slip.esi))}</td></tr>
            <tr><td>${escapeHtml(adjustmentLabel)}</td><td class="amount">${escapeHtml(formatSignedRupees(slip.attendanceAdjustment))}</td><td>Professional Tax</td><td class="amount">Rs ${escapeHtml(formatRupees(slip.professionalTax))}</td></tr>
            <tr class="totalRow"><th>Gross Pay</th><td class="amount">Rs ${escapeHtml(formatRupees(slip.grossPayable))}</td><th>Total Deductions</th><td class="amount">Rs ${escapeHtml(formatRupees(slip.totalDeductions))}</td></tr>
          </tbody></table></section>
          <div class="salaryNetBar"><div><strong>Total Net Payable</strong><span>Gross Pay - Total Deductions</span></div><div class="salaryNetBarAmount">Rs ${escapeHtml(formatRupees(slip.netPay))}</div></div>
          <div class="salaryWords"><div><strong>Gross Pay In Words:</strong> ${escapeHtml(slip.grossPayInWords)}</div><div><strong>Net Pay In Words:</strong> ${escapeHtml(slip.netPayInWords)}</div></div>
          <div class="salarySlipNote">This document has been automatically generated by ${escapeHtml(APP_NAME || "the payroll system")}; therefore, a signature is not required.</div>
        </article>
      `;
    }

    function showBulkPayslipDialog() {
      const monthRecords = salaryRecords.filter(function(record) {
        return Boolean(salaryHistoryFor(record, salaryMonth));
      });
      const dialog = document.getElementById("bulkPayslipDialog");
      const count = document.getElementById("bulkPayslipCount");
      if (!dialog || !count) return;
      count.textContent = String(monthRecords.length);
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "open");
    }

    function closeBulkPayslipDialog() {
      const dialog = document.getElementById("bulkPayslipDialog");
      if (dialog && typeof dialog.close === "function") dialog.close();
      else if (dialog) dialog.removeAttribute("open");
    }

    function generateCombinedSalaryPdf() {
      const monthRecords = salaryRecords.filter(function(record) {
        return Boolean(salaryHistoryFor(record, salaryMonth));
      });
      closeBulkPayslipDialog();
      if (!monthRecords.length) return;
      setContent(`<div class="panelHeader noPrint"><div><h2>Combined Salary Slips</h2><p>${escapeHtml(String(monthRecords.length))} generated payslips for ${escapeHtml(salaryMonthLabel(salaryMonth))}.</p></div><button class="secondaryButton compactButton" type="button" onclick="renderSalarySection()">Back</button></div><div class="salaryBulkPrint">${monthRecords.map(function(record) { return salarySlipMarkup(record, salarySlipFromHistory(record, salaryHistoryFor(record, salaryMonth))); }).join("")}</div>`);
      setTimeout(printCurrentPdf, 80);
    }

    function downloadBase64File(fileName, mimeType, base64Data) {
      const binary = atob(base64Data || "");
      const bytes = new Uint8Array(binary.length);

      for (let index = 0; index < binary.length; index++) {
        bytes[index] = binary.charCodeAt(index);
      }

      const url = URL.createObjectURL(new Blob([bytes], { type: mimeType || "application/octet-stream" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName || "salary-audit.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
    }

    function generateSalaryAuditExcel() {
      const button = document.getElementById("generateSalaryExcelBtn");
      const payslipKeys = salaryRecords.map(function(record) {
        const history = salaryHistoryFor(record, salaryMonth);
        return history && history.key || "";
      }).filter(Boolean);

      if (button) {
        button.disabled = true;
        button.textContent = "Preparing Excel...";
      }

      portalRpc
        .withSuccessHandler(function(response) {
          if (button) {
            button.disabled = false;
            button.textContent = "Generate Excel";
          }

          if (!response || !response.success || !response.data) {
            window.alert((response && response.message) || "Unable to generate the salary audit workbook.");
            return;
          }

          downloadBase64File(response.fileName, response.mimeType, response.data);
        })
        .withFailureHandler(function() {
          if (button) {
            button.disabled = false;
            button.textContent = "Generate Excel";
          }

          window.alert("Unable to contact the server while generating the salary audit workbook.");
        })
        .generateSalaryAuditWorkbook({
          monthValue: salaryMonth,
          payslipKeys: payslipKeys
        }, getSessionToken());
    }

    function renderSalarySection() {
      salaryMonth = salaryMonth || defaultSalaryMonth();
      const generatedRecords = salaryRecords.filter(function(record) {
        return Boolean(salaryHistoryFor(record, salaryMonth));
      });
      const generatedCount = generatedRecords.length;
      const payrollTotals = generatedRecords.reduce(function(totals, record) {
        const slip = salarySlipFromHistory(record, salaryHistoryFor(record, salaryMonth));
        totals.gross += slip.grossPayable;
        totals.deductions += slip.totalDeductions;
        totals.net += slip.netPay;
        return totals;
      }, { gross: 0, deductions: 0, net: 0 });
      let body = `
        <div class="emptyState">
          <div>
            <h2>No salary records found</h2>
            <p>Add employees to the confidential salary sheet to generate payslips.</p>
          </div>
        </div>
      `;

      if (salaryRecords.length) {
        body = `
          <div class="salaryListSummary">
            <div class="salaryMetricCard"><span>Employees</span><strong>${escapeHtml(salaryRecords.length)}</strong></div>
            <div class="salaryMetricCard"><span>Saved payslips</span><strong>${escapeHtml(generatedCount)}</strong></div>
            <div class="salaryMetricCard"><span>Total deductions</span><strong>Rs ${escapeHtml(formatRupees(payrollTotals.deductions))}</strong></div>
            <div class="salaryMetricCard"><span>Net payout</span><strong>Rs ${escapeHtml(formatRupees(payrollTotals.net))}</strong></div>
          </div>
          <div class="tableWrap">
            <table class="salaryListTable">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Monthly Pay</th>
                  <th>Statutory Deductions</th>
                  <th>Attendance</th>
                  <th>Saved Payout</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${salaryRecords.map(function(record, index) {
                  const history = salaryHistoryFor(record, salaryMonth);
                  const leavesValue = salaryHistoryValue(history, "leavesTaken", 0);
                  const extraValue = salaryHistoryValue(history, "extraWorkingDays", 0);
                  const savedAt = formatSalaryHistoryTime((history && (history.updatedAt || history.generatedAt)) || "");
                  const savedSlip = history ? salarySlipFromHistory(record, history) : null;

                  return `
                    <tr>
                      <td class="salaryEmployeeCell">
                        <strong>${escapeHtml(displayValue(record.name || record.employeeId))}</strong>
                        <span>${escapeHtml(displayValue(record.designation))} · ${escapeHtml(displayValue(record.employeeId))}</span>
                        <span>${escapeHtml(displayValue(record.email))}</span>
                      </td>
                      <td class="salaryMoneyStack">
                        <strong>Rs ${escapeHtml(formatRupees(inferMonthlyCtc(record)))}</strong>
                        <span>Annual: Rs ${escapeHtml(formatRupees(inferAnnualCtc(record)))}</span>
                      </td>
                      <td class="salaryMoneyStack">
                        <strong>Rs ${escapeHtml(formatRupees(moneyValue(record.pf) + moneyValue(record.esi) + moneyValue(record.professionalTax)))}</strong>
                        <span>PF ${escapeHtml(formatRupees(moneyValue(record.pf)))} · ESI ${escapeHtml(formatRupees(moneyValue(record.esi)))} · PT ${escapeHtml(formatRupees(moneyValue(record.professionalTax)))}</span>
                      </td>
                      <td>
                        <div class="salaryAttendanceEditor">
                          <label>Leaves<input id="salaryLeaves_${index}" class="salaryInput" type="number" min="0" step="0.5" value="${escapeHtml(leavesValue)}"></label>
                          <label>Extra days<input id="salaryExtra_${index}" class="salaryInput" type="number" min="0" step="0.5" value="${escapeHtml(extraValue)}"></label>
                          <span>Eligible leave: ${escapeHtml(salaryEligibleLeaves(record))} day${salaryEligibleLeaves(record) === 1 ? "" : "s"}</span>
                        </div>
                      </td>
                      <td class="salaryMoneyStack${savedSlip ? " net" : ""}">
                        ${savedSlip ? `<strong>Rs ${escapeHtml(formatRupees(savedSlip.netPay))}</strong><span>Gross Rs ${escapeHtml(formatRupees(savedSlip.grossPayable))} · LOP ${escapeHtml(savedSlip.lopDays)} day${savedSlip.lopDays === 1 ? "" : "s"}</span>` : `<strong>—</strong><span>Generate to calculate</span>`}
                      </td>
                      <td class="salaryStatusCell">
                        <span class="statusPill${history ? "" : " pending"}">${history ? "Saved" : "Not saved"}</span>
                        ${savedAt ? `<div class="salaryHistoryMeta">${escapeHtml(savedAt)}</div>` : ""}
                      </td>
                      <td>
                        <button class="primaryButton compactButton" type="button" onclick="showSalarySlipPreview(${index})">
                          ${history ? "Edit / Regenerate" : "Generate"}
                        </button>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>Salary Slips</h2>
            <p>Generate monthly payslips from the confidential salary sheet.</p>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="loadSalarySection()">
            Refresh
          </button>
        </div>

        <div class="confidentialNotice">
          Confidential salary data is read from the restricted salary spreadsheet and is available only inside this Admin workflow.
        </div>

        <div class="filterPanel">
          <div class="filterHeader">
            <strong>Payslip Month</strong>
            <span>${salaryRecords.length} salary records</span>
          </div>
          <div class="filterGrid">
            <label class="filterField" for="salaryMonthInput">
              Month
              <input id="salaryMonthInput" type="month" value="${escapeHtml(salaryMonth)}" onchange="salaryMonth=this.value || defaultSalaryMonth(); renderSalarySection()">
            </label>
          </div>
        </div>

        ${body}

        <div class="bulkPayslipActions noPrint">
          <div><strong>${generatedCount} salary slip${generatedCount === 1 ? "" : "s"} generated for ${escapeHtml(salaryMonthLabel(salaryMonth))}</strong><span>PDF and Excel include the same saved employees for the selected month. Excel adds a payout register plus one payslip sheet per employee.</span></div>
          <div class="salaryExportButtons">
            <button class="secondaryButton compactButton" type="button" onclick="showBulkPayslipDialog()" ${generatedCount ? "" : "disabled"}>Generate single PDF</button>
            <button id="generateSalaryExcelBtn" class="primaryButton compactButton" type="button" onclick="generateSalaryAuditExcel()" ${generatedCount ? "" : "disabled"}>Generate Excel</button>
          </div>
        </div>
        <dialog id="bulkPayslipDialog" class="bulkPayslipDialog noPrint">
          <div class="bulkPayslipDialogBody">
            <h3>Generate single PDF</h3>
            <p><strong id="bulkPayslipCount">${generatedCount}</strong> user${generatedCount === 1 ? "" : "s"} salary slip${generatedCount === 1 ? "" : "s"} generated for <strong>${escapeHtml(salaryMonthLabel(salaryMonth))}</strong>.</p>
            <p class="dialogHint">The PDF will include all generated slips for this selected month.</p>
            <div class="panelActions"><button class="secondaryButton compactButton" type="button" onclick="closeBulkPayslipDialog()">Cancel</button><button class="primaryButton compactButton" type="button" onclick="generateCombinedSalaryPdf()" ${generatedCount ? "" : "disabled"}>Generate PDF</button></div>
          </div>
        </dialog>
      `);
    }

    function showSalarySlipPreview(index) {
      const record = salaryRecords[index];

      if (!record) {
        return;
      }

      const monthInput = document.getElementById("salaryMonthInput");
      salaryMonth = monthInput && monthInput.value || salaryMonth || defaultSalaryMonth();
      const slip = calculatePayslip(record, index);
      currentSalarySlipPayload = buildSalarySlipPayload(record, slip);
      const adjustmentLabel = slip.attendanceAdjustment > 0
        ? "Extra Working Credit"
        : slip.attendanceAdjustment < 0
          ? "Attendance / LOP Adjustment"
          : "Attendance Adjustment";

      setContent(`
        <div class="panelHeader noPrint">
          <div>
            <h2>Salary Slip Preview</h2>
            <p id="payslipSaveStatus">Save this generated payslip to keep the month attendance history, then print when needed.</p>
          </div>
          <div class="panelActions">
            <button id="savePayslipBtn" class="primaryButton compactButton" type="button" onclick="saveCurrentSalarySlip()">
              Save / Regenerate
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="printCurrentPdf()">
              Print / Save PDF
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="renderSalarySection()">
              Back
            </button>
          </div>
        </div>

        <article class="pdfSheet salarySlipSheet">
          <header class="salarySlipHeader">
            <div class="salaryBrand">
              <img class="salaryBrandLogo" src="${escapeHtml(LOGO_URL)}" alt="${escapeHtml(COMPANY_INFO.name || APP_NAME)} logo">
              <div class="salaryBrandDetails">
                <h2>${escapeHtml(COMPANY_INFO.name || APP_NAME)}</h2>
                <p>${escapeHtml(COMPANY_INFO.address || "")}</p>
                <p>${escapeHtml(COMPANY_INFO.contact || "")}</p>
              </div>
            </div>
            <div class="salarySlipTitle">
              <p>Payslip For the Month</p>
              <h2>${escapeHtml(slip.monthLabel)}</h2>
            </div>
          </header>

          <section class="salarySummary">
            <div>
              <h3>Employee Summary</h3>
              <div class="salarySummaryRows">
                <div class="salarySummaryRow"><span>Employee Name</span><span>:</span><strong>${escapeHtml(displayValue(record.name))}</strong></div>
                <div class="salarySummaryRow"><span>Designation</span><span>:</span><strong>${escapeHtml(displayValue(record.designation))}</strong></div>
                <div class="salarySummaryRow"><span>Employee ID</span><span>:</span><strong>${escapeHtml(displayValue(record.employeeId))}</strong></div>
                <div class="salarySummaryRow"><span>Gender</span><span>:</span><strong>${escapeHtml(displayValue(record.gender))}</strong></div>
                <div class="salarySummaryRow"><span>Pay Period</span><span>:</span><strong>${escapeHtml(slip.monthLabel)}</strong></div>
              </div>
            </div>

            <aside class="salaryNetCard">
              <div class="salaryNetAmount">
                <strong>Rs ${escapeHtml(formatRupees(slip.netPay))}</strong>
                <span>Employee Net Pay</span>
              </div>
              <div class="salaryNetMeta">
                <div><span>Paid Days</span><span>:</span><strong>${escapeHtml(slip.totalWorkingDays)}</strong></div>
                <div><span>LOP Days</span><span>:</span><strong>${escapeHtml(slip.lopDays)}</strong></div>
                <div><span>Extra Working Days</span><span>:</span><strong>${escapeHtml(slip.extraWorkingDays)}</strong></div>
              </div>
            </aside>
          </section>

          <div class="salaryInfoStrip">
            <div>Bank <strong>: ${escapeHtml(displayValue(record.bankName))}</strong></div>
            <div>Account No <strong>: ${escapeHtml(displayValue(record.accountNo))}</strong></div>
            <div>Total Days <strong>: ${escapeHtml(slip.daysInMonth)}</strong></div>
            <div>Eligible Leaves <strong>: ${escapeHtml(slip.eligibleLeaves)}</strong></div>
            <div>Leaves Taken <strong>: ${escapeHtml(slip.leavesTaken)}</strong></div>
            <div>Excess Leave <strong>: ${escapeHtml(slip.excessLeaveDays)}</strong></div>
          </div>

          <section>
            <h3 class="salarySectionHeading">Salary Details</h3>
            <table class="salaryPayTable">
              <thead>
                <tr>
                  <th>Earnings</th>
                  <th class="amount">Amount</th>
                  <th>Deductions</th>
                  <th class="amount">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Annual CTC</td>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.annualCtc))}</td>
                  <td>PF Staff Contribution</td>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.pf))}</td>
                </tr>
                <tr>
                  <td>Monthly CTC</td>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.monthlyCtc))}</td>
                  <td>ESI Staff Contribution</td>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.esi))}</td>
                </tr>
                <tr>
                  <td>${escapeHtml(adjustmentLabel)}</td>
                  <td class="amount">${escapeHtml(formatSignedRupees(slip.attendanceAdjustment))}</td>
                  <td>Professional Tax</td>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.professionalTax))}</td>
                </tr>
                <tr class="totalRow">
                  <th>Gross Pay</th>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.grossPayable))}</td>
                  <th>Total Deductions</th>
                  <td class="amount">Rs ${escapeHtml(formatRupees(slip.totalDeductions))}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <div class="salaryNetBar">
            <div>
              <strong>Total Net Payable</strong>
              <span>Gross Pay - Total Deductions</span>
            </div>
            <div class="salaryNetBarAmount">Rs ${escapeHtml(formatRupees(slip.netPay))}</div>
          </div>

          <div class="salaryWords">
            <div><strong>Gross Pay In Words:</strong> ${escapeHtml(slip.grossPayInWords)}</div>
            <div><strong>Net Pay In Words:</strong> ${escapeHtml(slip.netPayInWords)}</div>
          </div>

          <div class="salarySlipNote">
            This document has been automatically generated by ${escapeHtml(APP_NAME || "the payroll system")}; therefore, a signature is not required.
          </div>
        </article>
      `);
    }

    function setPayslipSaveStatus(message, type) {
      const status = document.getElementById("payslipSaveStatus");

      if (!status) {
        return;
      }

      status.textContent = message || "";
      status.style.color = type === "error" ? "#b91c1c" : type === "success" ? "#047857" : "";
    }

    function updateSalaryHistoryRecord(record) {
      if (!record || !record.key) {
        return;
      }

      const key = normalizeKey(record.key);
      const existingIndex = salaryHistoryRecords.findIndex(function(history) {
        return normalizeKey(history && history.key) === key;
      });

      if (existingIndex === -1) {
        salaryHistoryRecords.push(record);
        return;
      }

      salaryHistoryRecords[existingIndex] = record;
    }

    function saveCurrentSalarySlip() {
      if (!currentSalarySlipPayload) {
        setPayslipSaveStatus("Generate the payslip preview before saving.", "error");
        return;
      }

      const button = document.getElementById("savePayslipBtn");

      if (button) {
        button.disabled = true;
        button.textContent = "Saving...";
      }

      setPayslipSaveStatus("Saving payslip history...", "");

      portalRpc
        .withSuccessHandler(function(response) {
          if (button) {
            button.disabled = false;
            button.textContent = "Saved";
          }

          if (!response || !response.success) {
            if (button) {
              button.textContent = "Save / Regenerate";
            }

            setPayslipSaveStatus((response && response.message) || "Unable to save payslip history.", "error");
            return;
          }

          updateSalaryHistoryRecord(response.record);
          setPayslipSaveStatus(response.message || "Payslip saved.", "success");
        })
        .withFailureHandler(function() {
          if (button) {
            button.disabled = false;
            button.textContent = "Save / Regenerate";
          }

          setPayslipSaveStatus("Unable to contact the server while saving payslip history.", "error");
        })
        .savePayslipHistory(currentSalarySlipPayload, getSessionToken());
    }

    function loadLetterheadSection() {
      clearPendingLetterheadPdf();
      activeLetterheadType = "";
      letterheadHistoryRecords = [];
      renderLetterheadSection();

      portalRpc
        .withSuccessHandler(function(response) {
          if (!response || !response.success) {
            return;
          }

          letterheadHistoryRecords = response.records || [];

          if (!activeLetterheadType) {
            renderLetterheadSection();
          }
        })
        .withFailureHandler(function() {})
        .getLetterheadHistory(getSessionToken());
    }

    function renderLetterheadSection() {
      setContent(`
        <div class="panelHeader">
          <div>
            <h2>Letter Head</h2>
            <p>Upload one or more Excel or CSV calibration reports and download a formatted PDF batch.</p>
          </div>
        </div>

        <div class="letterheadTiles">
          ${renderLetterheadTile("NABL", "nabl", "NABL Letter Head", "Use the NABL-accredited letter head and accreditation identification.")}
          ${renderLetterheadTile("NON_NABL", "nonNabl", "Non-NABL Letter Head", "Use the Non-NABL letter head without the accreditation identification.")}
          ${renderLetterheadTile("PLAIN", "plainPdf", "Excel / CSV to PDF", "Bulk-convert calibration report files to PDF without adding a letter head.")}
          ${renderLetterheadTile("CUSTOM", "custom", "Custom Letter Head", "Use your own PDF letterhead, signatures and watermark for one or more reports.")}
        </div>

        <div id="letterheadProgress" class="letterheadProgress" role="status" aria-live="polite"></div>
        ${renderLetterheadHistory()}
      `);
    }

    function renderLetterheadTile(type, cssClass, title, description) {
      const badge = type === "NABL" ? "NABL accredited" : type === "NON_NABL" ? "Non-NABL" : type === "CUSTOM" ? "Your letterhead" : "No letter head";
      return `
        <button class="letterheadCard letterheadCardChoice ${cssClass}" type="button"
          onclick="showLetterheadUploadForm('${type}')">
          <div>
            <span class="letterheadBadge">${badge}</span>
            <h3>${title}</h3>
            <p>${description}</p>
          </div>
          <span class="primaryButton compactButton" style="margin-top:22px;justify-content:center">
            Open ${title}
          </span>
        </button>
      `;
    }

    function showLetterheadUploadForm(type) {
      if (type === "CUSTOM") { showCustomLetterheadForm(); return; }
      clearPendingLetterheadPdf();
      activeLetterheadType = type;
      const isNabl = type === "NABL";
      const isPlain = type === "PLAIN";
      const title = isNabl ? "NABL Letter Head" : isPlain ? "Excel / CSV to PDF" : "Non-NABL Letter Head";
      const badge = isNabl ? "NABL accredited" : isPlain ? "No letter head" : "Non-NABL";

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${title}</h2>
            <p>${isPlain ? "Upload report files to convert them to PDF without adding a letter head." : "Upload calibration report files to generate and download the formatted PDF."}</p>
          </div>
          <button class="secondaryButton compactButton" type="button" onclick="loadLetterheadSection()">
            Back to Letter Head
          </button>
        </div>

        <section class="letterheadUploadPanel">
          <span class="letterheadBadge">${badge}</span>
          <h3 style="margin-top:16px">Upload report files</h3>
          <p>Select one or more <strong>.csv</strong>, <strong>.xls</strong>, or <strong>.xlsx</strong> files. Each report is added to a single downloadable ${title} PDF batch.</p>
          <div class="letterheadUpload">
            <input id="letterheadReportFiles" type="file" accept=".csv,.xls,.xlsx,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" multiple
              aria-label="Upload ${title} report files">
            <div class="formActions">
              <button class="primaryButton compactButton" type="button"
                onclick="processLetterheadFiles('${type}', 'letterheadReportFiles')">
                Generate PDF preview
              </button>
              <button class="secondaryButton compactButton" type="button" onclick="loadLetterheadSection()">
                Cancel
              </button>
            </div>
          </div>
          <div id="letterheadProgress" class="letterheadProgress" role="status" aria-live="polite"></div>
        </section>
      `);
    }

    function renderLetterheadHistory() {
      return `
        <section class="letterheadHistory">
          <div class="panelHeader">
            <div>
              <h3>Generation history</h3>
              <p>Latest 250 generated calibration reports.</p>
            </div>
          </div>
          ${letterheadHistoryRecords.length ? `
            <div class="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Generated</th>
                    <th>Type</th>
                    <th>Certificate</th>
                    <th>Customer</th>
                    <th>Instrument</th>
                    <th>Source file</th>
                    <th>Generated by</th>
                  </tr>
                </thead>
                <tbody>
                  ${letterheadHistoryRecords.map(function(record) {
                    return `
                      <tr>
                        <td>${escapeHtml(formatDateOnly(record.generatedAt))}</td>
                        <td>${escapeHtml(record.letterheadType)}</td>
                        <td>${escapeHtml(record.certificateNo || "-")}</td>
                        <td>${escapeHtml(record.customerName || "-")}</td>
                        <td>${escapeHtml(record.instrument || "-")}</td>
                        <td>${escapeHtml(record.sourceFile)}</td>
                        <td>${escapeHtml(record.generatedBy)}</td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
          ` : `
            <div class="emptyState">
              <div>
                <h3>No generated reports yet</h3>
                <p>The first completed batch will appear here.</p>
              </div>
            </div>
          `}
        </section>
      `;
    }

    function setLetterheadProgress(message, isError) {
      const status = document.getElementById("letterheadProgress");

      if (!status) {
        return;
      }

      status.textContent = message || "";
      status.style.color = isError ? "#b91c1c" : "";
    }

    function normalizedReportCell(value) {
      return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
    }

    function normalizedReportKey(value) {
      return normalizedReportCell(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    }

    function reportLabelValue(rows, aliases) {
      const normalizedAliases = aliases.map(normalizedReportKey);

      for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex] || [];

        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
          const rawCell = normalizedReportCell(row[columnIndex]);
          const key = normalizedReportKey(rawCell);
          const matchedAlias = normalizedAliases.find(function(alias) {
            return key === alias || key.indexOf(alias + " ") === 0;
          });

          if (!key || !matchedAlias) {
            continue;
          }

          const colonIndex = rawCell.indexOf(":");

          if (colonIndex !== -1) {
            const inlineValue = normalizedReportCell(rawCell.slice(colonIndex + 1));

            if (inlineValue) {
              return inlineValue;
            }
          }

          for (let valueIndex = columnIndex + 1; valueIndex < row.length; valueIndex++) {
            const value = normalizedReportCell(row[valueIndex]);

            if (value && normalizedReportKey(value) !== key) {
              return value.replace(/^[:\-\s]+/, "");
            }
          }
        }
      }

      return "";
    }

    function reportCustomerAddressLines(rows) {
      const customerRow = rows.findIndex(function(row) {
        return normalizedReportKey((row && row[0]) || "").indexOf("customer name address") === 0;
      });

      if (customerRow === -1) {
        const fallback = reportLabelValue(rows, ["customer address", "address"]);
        return fallback ? [fallback] : [];
      }

      const addressLines = [];

      for (let index = customerRow + 1; index < rows.length && index <= customerRow + 3; index++) {
        const value = normalizedReportCell((rows[index] || [])[0]);

        if (!value || normalizedReportKey(value).indexOf("date of calibration") === 0) {
          break;
        }

        addressLines.push(value);
      }

      return addressLines;
    }

    function reportJoinedLabelValue(rows, aliases) {
      const normalizedAliases = aliases.map(normalizedReportKey);

      for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex] || [];
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
          const cell = normalizedReportCell(row[columnIndex]);
          const key = normalizedReportKey(cell);
          const alias = normalizedAliases.find(function(candidate) {
            return key === candidate || key.indexOf(candidate + " ") === 0;
          });
          if (!alias) continue;

          const values = [];
          const colonIndex = cell.indexOf(":");
          if (colonIndex !== -1) {
            const inlineValue = normalizedReportCell(cell.slice(colonIndex + 1));
            if (inlineValue) values.push(inlineValue);
          }
          for (let index = columnIndex + 1; index < row.length; index++) {
            const value = normalizedReportCell(row[index]);
            if (value) values.push(value);
          }
          return values.join(" ");
        }
      }
      return "";
    }

    function reportLabelValueUntil(rows, aliases, stopAliases) {
      const normalizedAliases = aliases.map(normalizedReportKey);
      const normalizedStops = stopAliases.map(normalizedReportKey);
      for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex] || [];
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
          const cell = normalizedReportCell(row[columnIndex]);
          const key = normalizedReportKey(cell);
          const alias = normalizedAliases.find(function(candidate) { return key === candidate || key.indexOf(candidate + " ") === 0; });
          if (!alias) continue;
          const values = [];
          const colonIndex = cell.indexOf(":");
          if (colonIndex !== -1 && normalizedReportCell(cell.slice(colonIndex + 1))) values.push(normalizedReportCell(cell.slice(colonIndex + 1)));
          for (let index = columnIndex + 1; index < row.length; index++) {
            const value = normalizedReportCell(row[index]);
            const valueKey = normalizedReportKey(value);
            if (normalizedStops.some(function(stop) { return valueKey === stop || valueKey.indexOf(stop + " ") === 0; })) break;
            if (value) values.push(value);
          }
          return values.join(" ");
        }
      }
      return "";
    }

    function reportFormCode(rows) {
      for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const match = (rows[rowIndex] || []).map(normalizedReportCell).find(function(value) {
          return /^LAB\/[A-Z0-9.]+\/FF\/[A-Z0-9.-]+$/i.test(value);
        });
        if (match) return match;
      }
      return "";
    }

    function reportStandardRows(rows) {
      const headerIndex = rows.findIndex(function(row) {
        const key = normalizedReportKey((row || []).join(" "));
        return key.indexOf("nomenclature") !== -1 && key.indexOf("make model") !== -1 &&
          key.indexOf("traceable to no") !== -1 && key.indexOf("validity") !== -1;
      });
      if (headerIndex === -1) return [];

      const headers = rows[headerIndex] || [];
      const positions = ["nomenclature", "make model", "serial no", "range", "traceable to no", "validity"].map(function(term) {
        return headers.findIndex(function(value) { return normalizedReportKey(value).indexOf(term) !== -1; });
      });
      const standards = [];
      for (let rowIndex = headerIndex + 1; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex] || [];
        const joined = normalizedReportKey(row.join(" "));
        if (joined.indexOf("environmental condition") !== -1 || joined.indexOf("calibration results") !== -1) break;
        const values = positions.map(function(start, index) {
          if (start < 0) return "";
          const end = index + 1 < positions.length && positions[index + 1] >= 0 ? positions[index + 1] : row.length;
          return row.slice(start, end).map(normalizedReportCell).filter(Boolean).join(" ");
        });
        if (values.filter(Boolean).length >= 3) standards.push(values);
      }
      return standards;
    }

    function reportConversionFactor(rows) {
      const row = rows.find(function(values) {
        return normalizedReportKey((values || []).join(" ")).indexOf("conversion factor") !== -1;
      });

      if (!row) {
        return "";
      }

      return row.map(normalizedReportCell).filter(Boolean).join(" ")
        .replace(/^conversion factor\s*:?\s*/i, "");
    }

    function reportRemarks(rows) {
      const start = rows.findIndex(function(row) {
        return normalizedReportKey((row || []).join(" ")) === "remarks";
      });

      if (start === -1) {
        return [];
      }

      const remarks = [];

      for (let index = start + 1; index < rows.length; index++) {
        const line = (rows[index] || []).map(normalizedReportCell).filter(Boolean).join(" ");
        const key = normalizedReportKey(line);

        if (key.indexOf("end of certificate") !== -1 || key.indexOf("prepared by") !== -1 ||
            key.indexOf("calibrated by") !== -1 || key.indexOf("cont results") !== -1) {
          break;
        }

        if (!line) {
          continue;
        }

        if (/^\d+\./.test(line) || !remarks.length) {
          remarks.push(line);
        }
        else {
          remarks[remarks.length - 1] += " " + line;
        }
      }

      return remarks;
    }

    function reportSignatures(rows) {
      const labelRowIndex = rows.findIndex(function(row) {
        const key = normalizedReportKey((row || []).join(" "));
        return (key.indexOf("prepared by") !== -1 || key.indexOf("calibrated by") !== -1) && key.indexOf("checked by") !== -1;
      });

      if (labelRowIndex === -1) {
        return { preparedBy: "", checkedBy: "", verifiedBy: "" };
      }

      const labels = rows[labelRowIndex] || [];
      const positions = [
        { key: "preparedBy", match: normalizedReportKey((rows[labelRowIndex] || []).join(" ")).indexOf("calibrated by") !== -1 ? "calibrated by" : "prepared by" },
        { key: "checkedBy", match: "checked by" },
        { key: "verifiedBy", match: normalizedReportKey((rows[labelRowIndex] || []).join(" ")).indexOf("authorized by") !== -1 ? "authorized by" : "verified by" }
      ].map(function(item) {
        return {
          key: item.key,
          match: item.match,
          column: labels.findIndex(function(value) {
            return normalizedReportKey(value).indexOf(item.match) !== -1;
          })
        };
      }).filter(function(item) {
        return item.column !== -1;
      }).sort(function(left, right) {
        return left.column - right.column;
      });
      const result = { preparedBy: "", checkedBy: "", verifiedBy: "" };

      positions.forEach(function(position, positionIndex) {
        const labelCell = normalizedReportCell(labels[position.column]);
        const inlineSeparator = labelCell.indexOf(":");

        if (inlineSeparator !== -1) {
          const inlineValue = normalizedReportCell(labelCell.slice(inlineSeparator + 1));
          if (inlineValue) {
            result[position.key] = inlineValue;
            return;
          }
        }

        const endColumn = positionIndex + 1 < positions.length
          ? positions[positionIndex + 1].column
          : Math.max(labels.length, 1);

        for (let rowOffset = 1; rowOffset <= 4 && labelRowIndex + rowOffset < rows.length; rowOffset++) {
          const valueRow = rows[labelRowIndex + rowOffset] || [];

          for (let column = position.column; column < Math.max(endColumn, position.column + 1); column++) {
            const value = normalizedReportCell(valueRow[column]);
            const key = normalizedReportKey(value);

            if (!value || key.indexOf("written by") === 0 || key.indexOf("end of certificate") !== -1) {
              continue;
            }

            result[position.key] = value;
            return;
          }
        }
      });

      return result;
    }

    function reportPrintArea(workbook, sheetName) {
      const names = workbook && workbook.Workbook && workbook.Workbook.Names || [];
      const printArea = names.find(function(name) {
        return name.Name === "_xlnm.Print_Area" && String(name.Ref || "").indexOf(sheetName + "!") === 0;
      });

      if (!printArea || !printArea.Ref) {
        return undefined;
      }

      return String(printArea.Ref).split("!").pop().replace(/\$/g, "");
    }

    function reportTableRows(rows, headerTerms, stopTerms, maxRows) {
      const headerIndex = rows.findIndex(function(row) {
        const joined = normalizedReportKey((row || []).join(" "));
        return headerTerms.every(function(term) { return joined.indexOf(normalizedReportKey(term)) !== -1; });
      });

      if (headerIndex === -1) {
        return [];
      }

      const values = [];

      for (let index = headerIndex + 1; index < rows.length && values.length < maxRows; index++) {
        const cells = (rows[index] || []).map(normalizedReportCell).filter(Boolean);
        const joined = normalizedReportKey(cells.join(" "));

        if (stopTerms.some(function(term) { return joined.indexOf(normalizedReportKey(term)) !== -1; })) {
          break;
        }

        if (cells.length >= 3 && /\d/.test(cells.join(""))) {
          values.push(cells);
        }
      }

      return values;
    }

    function reportVolumeSections(rows) {
      const starts = [];
      rows.forEach(function(row, index) {
        const key = normalizedReportKey((row || []).join(" "));
        if (key.indexOf("lower volume") === 0 || key.indexOf("middle volume") === 0 || key.indexOf("nominal volume") === 0) {
          starts.push(index);
        }
      });

      return starts.map(function(start, sectionIndex) {
        const titleRow = rows[start] || [];
        const end = sectionIndex + 1 < starts.length ? starts[sectionIndex + 1] : rows.length;
        const title = normalizedReportCell(titleRow[0]);
        const volume = normalizedReportCell(titleRow[2]);
        const unit = normalizedReportCell(titleRow[4]);
        const measurementCount = normalizedReportCell(titleRow[13]);
        let readingsHeader = -1;

        for (let index = start + 1; index < end; index++) {
          const key = normalizedReportKey((rows[index] || []).join(" "));
          if (key.indexOf("si no") !== -1 && key.indexOf("standard instrument readings") !== -1) {
            readingsHeader = index;
            break;
          }
        }

        const readings = [];
        const summaries = [];
        if (readingsHeader !== -1) {
          for (let index = readingsHeader + 1; index < end; index++) {
            const row = rows[index] || [];
            const key = normalizedReportKey(row.join(" "));
            if (key.indexOf("remarks") === 0 || key.indexOf("end of certificate") !== -1 || key.indexOf("calibrated by") !== -1) break;
            if (key.indexOf("mean value") === 0 || key.indexOf("systematic error") === 0 ||
                key.indexOf("random error") === 0 || key.indexOf("measurement uncertainity") === 0 ||
                key.indexOf("measurement uncertainty") === 0) {
              summaries.push(row.map(normalizedReportCell).filter(Boolean).join(" "));
              continue;
            }
            const leftNo = normalizedReportCell(row[0]);
            const leftReading = normalizedReportCell(row[1]);
            const rightNo = normalizedReportCell(row[8]);
            const rightReading = normalizedReportCell(row[9]);
            if (/^\d+$/.test(leftNo) && leftReading) readings.push([leftNo, leftReading]);
            if (/^\d+$/.test(rightNo) && rightReading) readings.push([rightNo, rightReading]);
          }
        }

        return { title: title, volume: volume, unit: unit, measurementCount: measurementCount, readings: readings, summaries: summaries };
      }).filter(function(section) { return section.readings.length || section.summaries.length; });
    }

    function parseCalibrationWorkbook(arrayBuffer, fileName) {
      if (!window.XLSX) {
        throw new Error("Excel reader failed to load. Refresh the page and try again.");
      }

      const workbook = XLSX.read(arrayBuffer, { type: "array", cellDates: true });
      const sheetName = workbook.SheetNames.find(function(name) {
        return normalizedReportKey(name).indexOf("certificate") !== -1;
      }) || workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, {
        header: 1,
        raw: false,
        defval: "",
        range: reportPrintArea(workbook, sheetName)
      });
      const standards = reportStandardRows(rows);
      const results = reportTableRows(rows, ["sl no", "duc readings"], ["conversion factor", "remarks", "end of certificate"], 1000);
      const volumeSections = reportVolumeSections(rows);
      const signatures = reportSignatures(rows);
      const customerAddressLines = reportCustomerAddressLines(rows);
      const report = {
        sourceFile: fileName,
        certificateNo: reportLabelValueUntil(rows, ["certificate no", "certificate number"], ["page no"]),
        ulrNo: reportLabelValue(rows, ["ulr no", "ulr number"]),
        customerName: reportLabelValue(rows, ["customer name address", "customer name", "customer"]),
        customerAddressLines: customerAddressLines,
        customerAddress: customerAddressLines.join(" "),
        pageNo: reportJoinedLabelValue(rows, ["page no"]),
        noOfPages: reportLabelValue(rows, ["no of pages"]),
        dateOfReceipt: reportLabelValue(rows, ["date of receipt"]),
        dateOfIssue: reportLabelValue(rows, ["date of issue"]),
        srfNo: reportLabelValue(rows, ["srf no", "srf number"]),
        calibrationDate: reportLabelValue(rows, ["date of calibration", "calibration date"]),
        dueDate: reportLabelValue(rows, ["recomm cal due", "recommended calibration due", "calibration due"]),
        calibrationAt: reportLabelValue(rows, ["calibration done at"]),
        receiptCondition: reportLabelValue(rows, ["condition of duc on receipt", "condition on receipt"]),
        workInstruction: reportLabelValue(rows, ["calibration wi no", "wi no"]),
        formCode: reportFormCode(rows),
        method: reportLabelValue(rows, ["method used"]),
        instrument: reportLabelValue(rows, ["nomenclature"]),
        serialNo: reportLabelValue(rows, ["serial no", "serial number"]),
        makeModel: reportLabelValue(rows, ["make model", "make and model", "make"]),
        idNo: reportLabelValue(rows, ["code id no", "id no"]),
        range: reportLabelValue(rows, ["range"]),
        resolution: reportLabelValue(rows, ["resolution"]),
        location: reportLabelValue(rows, ["instrument location", "location"]),
        accuracy: reportLabelValue(rows, ["accuracy"]),
        temperature: reportLabelValue(rows, ["temperature"]),
        humidity: reportLabelValue(rows, ["humidity"]),
        parameter: reportLabelValue(rows, ["parameter"]),
        conversionFactor: reportConversionFactor(rows),
        remarks: reportRemarks(rows),
        preparedBy: signatures.preparedBy,
        checkedBy: signatures.checkedBy,
        verifiedBy: signatures.verifiedBy,
        standards: standards,
        results: results,
        volumeSections: volumeSections
      };

      if (!report.certificateNo && !report.customerName && !report.instrument) {
        const headerRow = rows.find(function(row) {
          return (row || []).filter(Boolean).length >= 3;
        }) || [];
        const dataRow = rows[rows.indexOf(headerRow) + 1] || [];
        const flat = {};
        headerRow.forEach(function(header, index) {
          flat[normalizedReportKey(header)] = normalizedReportCell(dataRow[index]);
        });
        report.certificateNo = flat["certificate no"] || flat["certificate number"] || "";
        report.customerName = flat["customer name"] || flat["customer"] || "";
        report.instrument = flat["nomenclature"] || flat["instrument"] || "";
        report.serialNo = flat["serial no"] || flat["serial number"] || "";
        report.calibrationDate = flat["calibration date"] || flat["date of calibration"] || "";
      }

      if (!report.noOfPages) {
        const pageCountMatch = String(report.pageNo || "").match(/\bof\s+(\d+)\b/i);
        report.noOfPages = pageCountMatch ? pageCountMatch[1] : "";
      }

      if (!report.certificateNo && !report.customerName) {
        throw new Error(fileName + " does not contain recognizable calibration report data.");
      }

      return report;
    }

    function drawLetterheadFrame(doc, letterheadType, report, pageNumber, preserveContent) {
      const isNabl = letterheadType === "NABL";
      const isPlain = letterheadType === "PLAIN";
      const blue = [42, 43, 122];
      const magenta = [219, 38, 126];
      if (!preserveContent) {
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, 210, 297, "F");
      }

      if (isPlain) {
        doc.setTextColor(35, 35, 35);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(5.6);
        return;
      }

      if (LOGO_URL) {
        try {
          doc.addImage(LOGO_URL, 8, 4, 29, 25, "COMPANY_HEADER_" + pageNumber, "FAST");
          if (!preserveContent) {
            const watermarkState = new doc.GState({ opacity: 0.035 });
            doc.setGState(watermarkState);
            doc.addImage(LOGO_URL, 52, 116, 106, 82, "COMPANY_WATERMARK_" + pageNumber, "FAST");
            doc.setGState(new doc.GState({ opacity: 1 }));
          }
        }
        catch (ignore) {
          // The certificate remains valid when the remote logo cannot be embedded.
        }
      }

      doc.setTextColor.apply(doc, magenta);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("BLR Techno Solutions (OPC) Pvt. Ltd.", 108, 11, { align: "center" });
      doc.setFont("helvetica", "normal");
      doc.setTextColor(30, 30, 30);
      doc.setFontSize(8);
      doc.text("No. 16, Vinayaka Nilaya, 2nd Main, BHCS 2nd Stage, Chandra Layout, Bengaluru - 40", 108, 17, { align: "center" });
      doc.text("Mob: 9739040484 / 8904522123 | Email: blrcalibration@gmail.com | Web: www.blrlts.com", 108, 22, { align: "center" });
      doc.setTextColor.apply(doc, blue);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text(isNabl ? "A NABL Accredited Calibration Laboratory As Per ISO/IEC 17025 : 2017" : "Calibration Laboratory - Non-NABL Certificate", 108, 27, { align: "center" });

      if (isNabl) {
        if (typeof NABL_LOGO_URL !== "undefined" && NABL_LOGO_URL) {
          try {
            doc.addImage(NABL_LOGO_URL, 184, 3, 15, 20, "NABL_MARK_CC3824_" + pageNumber, "FAST");
          }
          catch (ignore) {}
        }
      }

      doc.setDrawColor(35, 35, 35);
      doc.setLineWidth(0.35);
      doc.line(0, 30, 210, 30);
      doc.line(0, 36, 210, 36);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.text("Certificate of Calibration", 105, 34.3, { align: "center" });
      doc.line(0, 280, 210, 280);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(5.6);
      doc.setTextColor(35, 35, 35);
      doc.text("Note: 1. Results are valid at the time of and under the stated conditions of measurement.", 105, 284, { align: "center" });
      doc.text("2. This report shall not be reproduced except in full without written permission.", 105, 287, { align: "center" });
      doc.text("3. Standards used for calibration are traceable to national and international standards.", 105, 290, { align: "center" });
      doc.setTextColor.apply(doc, blue);
    }

    function reportDetailsRows(report) {
      const addressLines = Array.isArray(report.customerAddressLines) ? report.customerAddressLines : (report.customerAddress ? [report.customerAddress] : []);
      return [
        ["Certificate No:", report.certificateNo, "Page No:", report.pageNo],
        ["Customer Name & Address:", report.customerName, "No of Pages:", report.noOfPages],
        ["", addressLines[0] || "", "Date of Receipt:", report.dateOfReceipt],
        ["", addressLines[1] || "", "Date of Issue:", report.dateOfIssue],
        ["", addressLines.slice(2).join(" "), "SRF no:", report.srfNo],
        ["Date of Calibration:", report.calibrationDate, "Recomm Cal Due:", report.dueDate],
        ["Calibration Done At:", report.calibrationAt, "Condition of DUC on Receipt:", report.receiptCondition],
        ["Calibration WI no:", report.workInstruction, report.formCode || "", "Method Used: " + (report.method || "")]
      ];
    }

    function letterheadPageTop(letterheadType) {
      return letterheadType === "PLAIN" ? 10 : 39;
    }

    function ensureLetterheadPageSpace(doc, letterheadType, report, y, requiredHeight) {
      if (y + requiredHeight <= 276) return y;
      doc.addPage();
      drawLetterheadFrame(doc, letterheadType, report, doc.internal.getNumberOfPages());
      return letterheadPageTop(letterheadType);
    }

    function drawVolumeResultSections(doc, report, letterheadType, startY) {
      let y = startY;
      (report.volumeSections || []).forEach(function(section) {
        y = ensureLetterheadPageSpace(doc, letterheadType, report, y, 24);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.5);
        const heading = section.title + ": " + section.volume + (section.unit ? " " + section.unit : "") +
          (section.measurementCount ? " | No. of Measurements: " + section.measurementCount : "");
        doc.text(heading, 12, y);
        doc.autoTable({
          startY: y + 2,
          margin: { top: letterheadPageTop(letterheadType), left: 12, right: 12, bottom: 29 },
          head: [["Sl.No", "Standard Instrument Reading", "Sl.No", "Standard Instrument Reading"]],
          body: section.readings.reduce(function(rows, reading, index) {
            if (index % 2 === 0) rows.push([reading[0], reading[1], "", ""]);
            else {
              rows[rows.length - 1][2] = reading[0];
              rows[rows.length - 1][3] = reading[1];
            }
            return rows;
          }, []),
          theme: "grid",
          styles: { fontSize: 6, cellPadding: 1.1, halign: "center", lineColor: [148, 163, 184], lineWidth: 0.15 },
          headStyles: { fillColor: [71, 85, 105], textColor: 255 },
          didDrawPage: function() { drawLetterheadFrame(doc, letterheadType, report, doc.internal.getNumberOfPages(), true); }
        });
        y = doc.lastAutoTable.finalY + 2;
        if (section.summaries.length) {
          doc.autoTable({
            startY: y,
            margin: { top: letterheadPageTop(letterheadType), left: 12, right: 12, bottom: 29 },
            body: section.summaries.map(function(summary) { return [summary]; }),
            theme: "grid",
            styles: { fontSize: 6, cellPadding: 1.1, lineColor: [148, 163, 184], lineWidth: 0.15 },
            didDrawPage: function() { drawLetterheadFrame(doc, letterheadType, report, doc.internal.getNumberOfPages(), true); }
          });
          y = doc.lastAutoTable.finalY + 3;
        }
      });
      return y;
    }

    function addCalibrationReportPage(doc, report, letterheadType, isFirst) {
      if (!isFirst) {
        doc.addPage();
      }

      drawLetterheadFrame(doc, letterheadType, report, doc.internal.getNumberOfPages());
      doc.autoTable({
        startY: letterheadPageTop(letterheadType),
        margin: { top: letterheadPageTop(letterheadType), left: 12, right: 12, bottom: 29 },
        body: reportDetailsRows(report),
        theme: "grid",
        styles: { font: "helvetica", fontSize: 6.5, cellPadding: 1.5, textColor: [15, 23, 42], lineColor: [148, 163, 184], lineWidth: 0.15 },
        columnStyles: { 0: { fontStyle: "bold", cellWidth: 28 }, 1: { cellWidth: 65 }, 2: { fontStyle: "bold", cellWidth: 28 }, 3: { cellWidth: 65 } }
      });

      let y = doc.lastAutoTable.finalY + 3;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text("DEVICE UNDER CALIBRATION (DUC) DETAILS", 105, y, { align: "center" });
      doc.autoTable({
        startY: y + 2,
        margin: { top: letterheadPageTop(letterheadType), left: 12, right: 12, bottom: 29 },
        body: [
          ["Nomenclature", report.instrument, "Serial No", report.serialNo],
          ["Make / Model", report.makeModel, "Code / ID No", report.idNo],
          ["Range", report.range, "Resolution", report.resolution],
          ["Instrument Location", report.location, "Accuracy", report.accuracy]
        ],
        theme: "grid",
        styles: { fontSize: 6.5, cellPadding: 1.4, lineColor: [148, 163, 184], lineWidth: 0.15 },
        columnStyles: { 0: { fontStyle: "bold", cellWidth: 28 }, 1: { cellWidth: 65 }, 2: { fontStyle: "bold", cellWidth: 28 }, 3: { cellWidth: 65 } }
      });

      y = doc.lastAutoTable.finalY + 3;
      doc.setFont("helvetica", "bold");
      doc.text("STANDARD (STD) INSTRUMENT USED", 105, y, { align: "center" });
      doc.autoTable({
        startY: y + 2,
        margin: { top: letterheadPageTop(letterheadType), left: 12, right: 12, bottom: 29 },
        head: [["Nomenclature", "Make / Model", "Serial No", "Range", "Traceable to / No.", "Validity"]],
        body: report.standards.length ? report.standards.map(function(row) {
          return [row[0] || "", row[1] || "", row[2] || "", row[3] || "", row[4] || "", reportValidityDisplay(row[5])];
        }) : [["-", "-", "-", "-", "-", "-"]],
        theme: "grid",
        styles: { fontSize: 6, cellPadding: 1.2, lineColor: [148, 163, 184], lineWidth: 0.15 },
        headStyles: { fillColor: letterheadType === "NABL" ? [15, 76, 92] : letterheadType === "PLAIN" ? [71, 85, 105] : [194, 65, 12], textColor: 255 },
        didDrawPage: function() { drawLetterheadFrame(doc, letterheadType, report, doc.internal.getNumberOfPages(), true); }
      });

      y = doc.lastAutoTable.finalY + 3;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.5);
      doc.text("Environmental Condition: Temperature " + (report.temperature || "-") + " | Humidity " + (report.humidity || "-"), 12, y);
      doc.setFont("helvetica", "bold");
      doc.text("CALIBRATION RESULTS" + (report.parameter ? " - " + report.parameter : ""), 12, y + 4);
      if (report.volumeSections && report.volumeSections.length) {
        y = drawVolumeResultSections(doc, report, letterheadType, y + 7);
      }
      else {
        doc.autoTable({
          startY: y + 6,
          margin: { top: letterheadPageTop(letterheadType), left: 12, right: 12, bottom: 29 },
          head: [["Sl.No", "DUC Reading", "Ascending", "Descending", "Mean", "Error", "Uncertainty"]],
          body: report.results.length ? report.results.map(function(row, index) {
            const padded = row.slice(0, 7);
            while (padded.length < 7) padded.push("");
            if (!/^\d+$/.test(padded[0])) padded.unshift(String(index + 1));
            return padded.slice(0, 7);
          }) : [["1", "-", "-", "-", "-", "-", "-"]],
          theme: "grid",
          styles: { fontSize: 5.8, cellPadding: 1.1, halign: "center", lineColor: [148, 163, 184], lineWidth: 0.15 },
          headStyles: { fillColor: [71, 85, 105], textColor: 255 },
          didDrawPage: function() { drawLetterheadFrame(doc, letterheadType, report, doc.internal.getNumberOfPages(), true); }
        });
        y = doc.lastAutoTable.finalY + 3;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6);
      if (report.conversionFactor) {
        y = ensureLetterheadPageSpace(doc, letterheadType, report, y, 8);
        doc.setFont("helvetica", "bold");
        doc.text("Conversion Factor: ", 12, y);
        doc.setFont("helvetica", "normal");
        doc.text(report.conversionFactor, 35, y);
        y += 3.2;
      }

      const remarks = Array.isArray(report.remarks) && report.remarks.length ? report.remarks : [
        "1. This calibration certificate refers only to the particular instrument/parameter detailed above.",
        "2. The calibration results are valid at the time of and under the stated conditions of measurement.",
        "3. This report shall not be reproduced except in full without written approval of the laboratory."
      ];
      doc.setFont("helvetica", "bold");
      doc.text("Remarks:", 12, y);
      y += 2.8;
      doc.setFont("helvetica", "normal");

      remarks.forEach(function(remark) {
        const lines = doc.splitTextToSize(remark, 184);
        y = ensureLetterheadPageSpace(doc, letterheadType, report, y, lines.length * 2.35 + 3);
        doc.text(lines, 12, y);
        y += lines.length * 2.35 + 0.5;
      });

      const signY = ensureLetterheadPageSpace(doc, letterheadType, report, y + 5, 10);
      doc.setFont("helvetica", "bold");
      doc.text("Prepared by", 28, signY, { align: "center" });
      doc.text("Checked by", 105, signY, { align: "center" });
      doc.text("Verified by", 182, signY, { align: "center" });
      doc.setFont("helvetica", "normal");
      doc.text(report.preparedBy || "", 28, signY + 4, { align: "center" });
      doc.text(report.checkedBy || "", 105, signY + 4, { align: "center" });
      doc.text(report.verifiedBy || "", 182, signY + 4, { align: "center" });
    }

    function generateLetterheadPdf(reports, letterheadType) {
      if (!window.jspdf || !window.jspdf.jsPDF) {
        throw new Error("PDF generator failed to load. Refresh the page and try again.");
      }

      const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      reports.forEach(function(report, index) {
        addCalibrationReportPage(doc, report, letterheadType, index === 0);
      });
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
      const prefix = letterheadType === "NABL" ? "NABL" : letterheadType === "PLAIN" ? "Converted" : "Non-NABL";
      const fileName = prefix + "-calibration-reports-" + timestamp + ".pdf";
      const blob = doc.output("blob");
      return {
        blob: blob,
        url: URL.createObjectURL(blob),
        dataUri: doc.output("datauristring"),
        fileName: fileName
      };
    }

    function clearPendingLetterheadPdf() {
      if (pendingLetterheadPdf && pendingLetterheadPdf.url) {
        URL.revokeObjectURL(pendingLetterheadPdf.url);
      }

      pendingLetterheadPdf = null;
    }

    function letterheadPreviewTableRows(rows) {
      return rows.map(function(row) {
        return "<tr>" + row.map(function(value, index) {
          const tag = index % 2 === 0 ? "th" : "td";
          return "<" + tag + ">" + escapeHtml(value || "") + "</" + tag + ">";
        }).join("") + "</tr>";
      }).join("");
    }

    function letterheadVolumePreviewMarkup(sections) {
      return (sections || []).map(function(section) {
        const pairedRows = section.readings.reduce(function(rows, reading, index) {
          if (index % 2 === 0) rows.push([reading[0], reading[1], "", ""]);
          else {
            rows[rows.length - 1][2] = reading[0];
            rows[rows.length - 1][3] = reading[1];
          }
          return rows;
        }, []);
        return `
          <h4 class="letterheadSectionTitle">${escapeHtml(section.title)}: ${escapeHtml(section.volume)} ${escapeHtml(section.unit)}${section.measurementCount ? " | No. of Measurements: " + escapeHtml(section.measurementCount) : ""}</h4>
          <table class="letterheadResults"><thead><tr><th>Sl.No</th><th>Standard Instrument Reading</th><th>Sl.No</th><th>Standard Instrument Reading</th></tr></thead>
            <tbody>${pairedRows.map(function(row) { return "<tr>" + row.map(function(value) { return "<td>" + escapeHtml(value || "") + "</td>"; }).join("") + "</tr>"; }).join("")}</tbody>
          </table>
          ${section.summaries.length ? `<table><tbody>${section.summaries.map(function(value) { return "<tr><td>" + escapeHtml(value) + "</td></tr>"; }).join("")}</tbody></table>` : ""}`;
      }).join("");
    }

    function letterheadReportPreviewMarkup(report, letterheadType, pageNumber) {
      const isPlain = letterheadType === "PLAIN";
      const standards = report.standards && report.standards.length ? report.standards : [["-", "-", "-", "-", "-", "-"]];
      const results = report.results && report.results.length ? report.results : [["1", "-", "-", "-", "-", "-", "-"]];
      const remarks = Array.isArray(report.remarks) ? report.remarks : [];
      const detailRows = reportDetailsRows(report);

      return `
        <article class="pdfSheet letterheadPreviewSheet">
          ${isPlain ? "" : `<header class="pdfHeader">
            <img class="pdfLogo" src="${escapeHtml(LOGO_URL)}" alt="Company logo">
            <div class="pdfCompany">
              <h2>BLR Techno Solutions (OPC) Pvt. Ltd.</h2>
              <p class="pdfAddressLine">No. 16, Vinayaka Nilaya, 2nd Main, BHCS 2nd Stage, Chandra Layout, Bengaluru - 40</p>
              <p class="pdfContactLine">Mob: 9739040484 / 8904522123 | Email: blrcalibration@gmail.com | Web: www.blrlts.com</p>
            </div>
            ${letterheadType === "NABL" && typeof NABL_LOGO_URL !== "undefined" && NABL_LOGO_URL ? `<img class="pdfLogo" src="${escapeHtml(NABL_LOGO_URL)}" alt="NABL CC-3824 logo">` : ""}
          </header>
          <p class="letterheadAccreditation">${letterheadType === "NABL" ? "A NABL Accredited Calibration Laboratory As Per ISO/IEC 17025 : 2017" : "Calibration Laboratory - Non-NABL Certificate"}</p>
          <div class="pdfTitle">Certificate of Calibration</div>`}
          <table><tbody>${letterheadPreviewTableRows(detailRows)}</tbody></table>

          <h3 class="letterheadSectionTitle">DEVICE UNDER CALIBRATION (DUC) DETAILS</h3>
          <table><tbody>${letterheadPreviewTableRows([
            ["Nomenclature", report.instrument, "Serial No", report.serialNo],
            ["Make / Model", report.makeModel, "Code / ID No", report.idNo],
            ["Range", report.range, "Resolution", report.resolution],
            ["Instrument Location", report.location, "Accuracy", report.accuracy]
          ])}</tbody></table>

          <h3 class="letterheadSectionTitle">STANDARD (STD) INSTRUMENT USED</h3>
          <table class="letterheadStandards"><thead><tr><th>Nomenclature</th><th>Make / Model</th><th>Serial No</th><th>Range</th><th>Traceable to / No.</th><th>Validity</th></tr></thead>
            <tbody>${standards.map(function(row) { return "<tr>" + row.slice(0, 6).map(function(value,index) { return "<td>" + escapeHtml((index===5?reportValidityDisplay(value):value) || "") + "</td>"; }).join("") + "</tr>"; }).join("")}</tbody>
          </table>

          <p><strong>Environmental Condition:</strong> Temperature ${escapeHtml(report.temperature || "-")} | Humidity ${escapeHtml(report.humidity || "-")}</p>
          <h3 class="letterheadSectionTitle">CALIBRATION RESULTS${report.parameter ? " - " + escapeHtml(report.parameter) : ""}</h3>
          ${report.volumeSections && report.volumeSections.length ? letterheadVolumePreviewMarkup(report.volumeSections) : `<table class="letterheadResults"><thead><tr><th>Sl.No</th><th>DUC Reading</th><th>Ascending</th><th>Descending</th><th>Mean</th><th>Error</th><th>Uncertainty</th></tr></thead>
            <tbody>${results.map(function(row, index) {
              const values = row.slice(0, 7);
              while (values.length < 7) values.push("");
              if (!/^\d+$/.test(values[0])) values.unshift(String(index + 1));
              return "<tr>" + values.slice(0, 7).map(function(value) { return "<td>" + escapeHtml(value || "") + "</td>"; }).join("") + "</tr>";
            }).join("")}</tbody>
          </table>`}

          <div class="letterheadPreviewRemarks">
            ${report.conversionFactor ? "<p><strong>Conversion Factor:</strong> " + escapeHtml(report.conversionFactor) + "</p>" : ""}
            <p><strong>Remarks:</strong></p>
            ${remarks.map(function(remark) { return "<p>" + escapeHtml(remark) + "</p>"; }).join("")}
          </div>
          <div class="letterheadPreviewSignatures">
            <div><strong>Prepared by</strong><p>${escapeHtml(report.preparedBy || "")}</p></div>
            <div><strong>Checked by</strong><p>${escapeHtml(report.checkedBy || "")}</p></div>
            <div><strong>Verified by</strong><p>${escapeHtml(report.verifiedBy || "")}</p></div>
          </div>
          <footer class="letterheadPreviewFooter">
            <div>Note: 1. Results are valid at the time of and under the stated conditions of measurement.</div>
            <div>2. This report shall not be reproduced except in full without written permission.</div>
            <div>3. Standards used for calibration are traceable to national and international standards.</div>
          </footer>
        </article>`;
    }

    function renderLetterheadPreview(letterheadType, reports, pdf) {
      const isNabl = letterheadType === "NABL";
      const title = isNabl ? "NABL Letter Head" : letterheadType === "PLAIN" ? "Excel / CSV to PDF" : "Non-NABL Letter Head";
      pendingLetterheadPdf = pdf;
      activeLetterheadType = letterheadType;

      setContent(`
        <div class="panelHeader">
          <div>
            <h2>${title} preview</h2>
            <p>${reports.length} ${reports.length === 1 ? "report" : "reports"} ready for review.</p>
          </div>
          <div class="panelActions">
            <button class="primaryButton compactButton" type="button" onclick="downloadPendingLetterheadPdf()">
              Download PDF
            </button>
            <button class="secondaryButton compactButton" type="button" onclick="showLetterheadUploadForm('${letterheadType}')">
              Back to upload
            </button>
          </div>
        </div>
        <div id="letterheadProgress" class="letterheadProgress" role="status" aria-live="polite">Preview generated successfully. Review the report below before downloading.</div>
        <div class="letterheadPreviewPages">
          ${reports.map(function(report, index) { return letterheadReportPreviewMarkup(report, letterheadType, index + 1); }).join("")}
        </div>
      `);
    }

    function downloadPendingLetterheadPdf() {
      if (!pendingLetterheadPdf || !pendingLetterheadPdf.url) {
        setLetterheadProgress("Generate the PDF preview before downloading.", true);
        return;
      }

      const link = document.createElement("a");
      link.href = pendingLetterheadPdf.url;
      link.download = pendingLetterheadPdf.fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setLetterheadProgress("PDF downloaded: " + pendingLetterheadPdf.fileName, false);
    }

    function readReportFile(file) {
      return new Promise(function(resolve, reject) {
        const reader = new FileReader();
        reader.onload = function() {
          try {
            resolve(parseCalibrationWorkbook(reader.result, file.name));
          }
          catch (error) {
            reject(error);
          }
        };
        reader.onerror = function() { reject(new Error("Unable to read " + file.name)); };
        reader.readAsArrayBuffer(file);
      });
    }

    async function processLetterheadFiles(letterheadType, inputId) {
      const input = document.getElementById(inputId);
      const files = input ? Array.from(input.files || []) : [];

      if (!files.length) {
        setLetterheadProgress("Select at least one Excel or CSV report file.", true);
        return;
      }

      if (files.length > 50) {
        setLetterheadProgress("Upload up to 50 report files in one batch.", true);
        return;
      }

      setLetterheadProgress("Reading " + files.length + (files.length === 1 ? " report..." : " reports..."), false);

      try {
        const reports = [];

        for (let index = 0; index < files.length; index++) {
          setLetterheadProgress("Reading " + files[index].name + " (" + (index + 1) + " of " + files.length + ")...", false);
          reports.push(await readReportFile(files[index]));
        }

        if (letterheadType === "NABL") {
          const missingUlr = reports.filter(function(report) { return !normalizedReportCell(report.ulrNo); });
          if (missingUlr.length) {
            throw new Error("Missing ULR: NABL letter head was not generated. Add a ULR No. and validate " + missingUlr.map(function(report) { return report.sourceFile; }).join(", ") + ".");
          }
        }

        if (letterheadType === "NON_NABL") {
          const nablReports = reports.filter(function(report) { return Boolean(normalizedReportCell(report.ulrNo)); });
          if (nablReports.length) {
            throw new Error("Looks like a NABL report: ULR No. was found in " + nablReports.map(function(report) { return report.sourceFile; }).join(", ") + ". Validate the files and use NABL Letter Head instead.");
          }
        }

        setLetterheadProgress("Generating formatted PDF preview...", false);
        const generatedPdf = generateLetterheadPdf(reports, letterheadType);
        const historyPayload = reports.map(function(report) {
          return {
            letterheadType: letterheadType,
            sourceFile: report.sourceFile,
            generatedPdf: generatedPdf.fileName,
            certificateNo: report.certificateNo,
            customerName: report.customerName,
            instrument: report.instrument,
            serialNo: report.serialNo,
            calibrationDate: report.calibrationDate,
            report: report
          };
        });

        renderLetterheadPreview(letterheadType, reports, generatedPdf);
        setLetterheadProgress("Preview ready. Saving report history...", false);
        portalRpc
          .withSuccessHandler(function(response) {
            if (!response || !response.success) {
              setLetterheadProgress("Preview ready. Report history is unavailable, but the PDF can still be downloaded.", false);
              return;
            }

            setLetterheadProgress("Preview ready. " + response.message, false);
          })
          .withFailureHandler(function() {
            setLetterheadProgress("Preview ready. Report history is unavailable, but the PDF can still be downloaded.", false);
          })
          .saveLetterheadReports({ reports: historyPayload }, getSessionToken());
      }
      catch (error) {
        setLetterheadProgress(error && error.message ? error.message : "Unable to generate the letter head PDF.", true);
      }
    }

    let referenceKind = 'instrument';
    let referenceRecords = [];
    let referenceFilter = '';
    let referencePage = 1;
    function loadReferenceData(kind) {
      if (!CURRENT_IS_ADMIN) return;
      referenceKind = kind === 'state' ? 'state' : 'instrument';
      referenceFilter = ''; referencePage = 1;
      showLoading('Loading reference data', 'Please wait while records are refreshed.');
      portalRpc.withSuccessHandler(function(result) {
        if (!result || !result.success) return showError('Reference data unavailable', result?.message || 'Unable to load records.', 'loadReferenceData()');
        referenceRecords = result.records || []; renderReferenceData();
      }).withFailureHandler(function() { showError('Reference data unavailable', 'Unable to contact the server.', 'loadReferenceData()'); }).getReferenceData(referenceKind, getSessionToken());
    }
    function filterReferenceData() {
      referenceFilter = document.getElementById('referenceSearch').value.trim().toLowerCase(); referencePage=1; renderReferenceData();
    }
    function renderReferenceData() {
      const instrument=referenceKind==='instrument';
      const filtered=referenceRecords.filter(r=>[r.name,r.code,r.quotationType,r.scope,r.rangeModel].some(v=>String(v||'').toLowerCase().includes(referenceFilter)));
      const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE)); referencePage=Math.min(referencePage,pages);
      const entries=filtered.slice((referencePage-1)*PAGE_SIZE,referencePage*PAGE_SIZE);
      setContent(`<div class="moduleHeader"><div><h2>Reference data</h2><p>Manage the instruments used in quotations and the state codes used in invoices.</p></div></div>
        <div class="formActions"><button type="button" class="${instrument?'primaryButton':'secondaryButton'}" onclick="loadReferenceData('instrument')">Instrument catalog</button><button type="button" class="${!instrument?'primaryButton':'secondaryButton'}" onclick="loadReferenceData('state')">State codes</button><button type="button" class="secondaryButton" onclick="loadSrfNumbers()">Update SRF number</button></div>
        <p>Removed entries are hidden from new documents and can be restored. Existing documents are preserved.</p>
        <div class="formActions"><label class="field">Search<input id="referenceSearch" type="search" value="${escapeHtml(referenceFilter)}" onkeydown="if(event.key==='Enter') filterReferenceData()"></label><button class="secondaryButton" type="button" onclick="filterReferenceData()">Search</button><button class="primaryButton" type="button" onclick="editReferenceData(0)">Add ${instrument?'instrument':'state code'}</button></div>
        <div class="tableWrap"><table><thead><tr>${instrument?'<th>Instrument</th><th>Type</th><th>Scope</th><th>Range / model</th>':'<th>Code</th><th>State / union territory</th>'}<th>Status</th><th>Actions</th></tr></thead><tbody>
        ${entries.map(r=>`<tr>${instrument?`<td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.quotationType||'—')}</td><td>${escapeHtml(r.scope||'—')}</td><td>${escapeHtml(r.rangeModel||'—')}</td>`:`<td>${escapeHtml(r.code)}</td><td>${escapeHtml(r.name)}</td>`}<td>${r.active?'Active':'Removed'}</td><td><button class="secondaryButton compactButton" type="button" onclick="editReferenceData(${r.id})">Edit</button> <button class="secondaryButton compactButton" type="button" onclick="toggleReferenceData(${r.id})">${r.active?'Remove':'Restore'}</button></td></tr>`).join('') || `<tr><td colspan="${instrument?6:4}">No matching records.</td></tr>`}</tbody></table></div>
        <div class="formActions"><span>${filtered.length} record(s) · Page ${referencePage} of ${pages}</span><button class="secondaryButton compactButton" type="button" ${referencePage===1?'disabled':''} onclick="changeReferencePage(-1)">Previous</button><button class="secondaryButton compactButton" type="button" ${referencePage===pages?'disabled':''} onclick="changeReferencePage(1)">Next</button></div>`);
    }
    let srfNumberRecords = [], srfNumberFilter = '', srfNumberPage = 1;
    function loadSrfNumbers() {
      if (!CURRENT_IS_ADMIN) return;
      showLoading('Loading SRF numbers', 'Please wait while records are refreshed.');
      portalRpc.withSuccessHandler(function(result) {
        if(!result?.success) return showError('SRF numbers unavailable',result?.message || 'Unable to load records.','loadReferenceData()');
        srfNumberRecords=result.records || []; srfNumberFilter=''; srfNumberPage=1; renderSrfNumbers();
      }).withFailureHandler(function(){showError('SRF numbers unavailable','Unable to contact the server.','loadReferenceData()');}).getSrfNumberRecords(getSessionToken());
    }
    function renderSrfNumbers() {
      const filtered=srfNumberRecords.filter(r=>[r.srfNo,r.customerName,r.customerId].some(v=>String(v||'').toLowerCase().includes(srfNumberFilter)));
      const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE)); srfNumberPage=Math.min(srfNumberPage,pages);
      const entries=filtered.slice((srfNumberPage-1)*PAGE_SIZE,srfNumberPage*PAGE_SIZE);
      setContent(`<div class="moduleHeader"><div><h2>Reference data</h2><p>Update SRF numbers and their linked records.</p></div></div>
        <div class="formActions"><button class="secondaryButton" type="button" onclick="loadReferenceData('instrument')">Instrument catalog</button><button class="secondaryButton" type="button" onclick="loadReferenceData('state')">State codes</button><button class="primaryButton" type="button" onclick="loadSrfNumbers()">Update SRF number</button></div>
        <div class="formActions"><label class="field">Search by customer or SRF number<input id="srfNumberSearch" type="search" value="${escapeHtml(srfNumberFilter)}" onkeydown="if(event.key==='Enter') filterSrfNumbers()"></label><button class="secondaryButton" type="button" onclick="filterSrfNumbers()">Search</button></div>
        <div class="tableWrap"><table><thead><tr><th>Current SRF number</th><th>Customer name</th><th>Customer ID</th><th>Quotation number</th><th>Invoice number</th><th>Action</th></tr></thead><tbody>
        ${entries.map(r=>`<tr><td>${escapeHtml(r.srfNo)}</td><td>${escapeHtml(r.customerName || '—')}</td><td>${escapeHtml(r.customerId || '—')}</td><td>${escapeHtml(r.quotationNo || '—')}</td><td>${escapeHtml((r.invoiceNos || []).join(', ') || '—')}</td><td><button type="button" class="secondaryButton compactButton" onclick="editSrfNumber(${r.id})">Update</button></td></tr>`).join('') || '<tr><td colspan="6">No matching SRFs.</td></tr>'}</tbody></table></div>
        <div class="formActions"><span>${filtered.length} record(s) · Page ${srfNumberPage} of ${pages}</span><button class="secondaryButton compactButton" type="button" ${srfNumberPage===1?'disabled':''} onclick="changeSrfNumberPage(-1)">Previous</button><button class="secondaryButton compactButton" type="button" ${srfNumberPage===pages?'disabled':''} onclick="changeSrfNumberPage(1)">Next</button></div>`);
    }
    function filterSrfNumbers(){srfNumberFilter=document.getElementById('srfNumberSearch').value.trim().toLowerCase();srfNumberPage=1;renderSrfNumbers();}
    function changeSrfNumberPage(delta){srfNumberPage+=delta;renderSrfNumbers();}
    function editSrfNumber(id){
      const record=srfNumberRecords.find(r=>r.id===id);if(!record)return;
      document.getElementById('srfNumberDialog')?.remove();
      const dialog=document.createElement('dialog');dialog.id='srfNumberDialog';dialog.className='confirmationDialog';dialog.setAttribute('aria-labelledby','srfNumberTitle');
      dialog.innerHTML=`<h2 id="srfNumberTitle">Update SRF number</h2><p>Current SRF: <strong>${escapeHtml(record.srfNo)}</strong><br>Customer: ${escapeHtml(record.customerName || '—')} (${escapeHtml(record.customerId || '—')})</p><form id="srfNumberForm"><label class="field">New SRF number *<input id="srfNumberNew" required maxlength="40" value="${escapeHtml(record.srfNo)}" autocomplete="off"></label><p id="srfNumberError" role="alert"></p><div class="formActions"><button type="button" class="secondaryButton" id="srfNumberCancel">Cancel</button><button type="submit" class="primaryButton">Continue</button></div></form>`;
      document.body.appendChild(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.querySelector('#srfNumberCancel').onclick=()=>dialog.close();
      dialog.querySelector('form').onsubmit=async function(event){event.preventDefault();const value=dialog.querySelector('#srfNumberNew').value.trim().toUpperCase();const error=dialog.querySelector('#srfNumberError');
        if(!/^[LO]\/\d+[A-Z]*$/.test(value)){error.textContent='Enter a valid SRF number, such as L/2269 or O/2256N.';return;}
        if(srfNumberRecords.some(r=>String(r.srfNo).trim().toUpperCase()===value)){error.textContent='This new SRF number already exists and the action cannot be completed.';return;}
        const approved=await confirmAction({title:'Update '+record.srfNo+' to '+value+'?',message:'The SRF number and its linked quotation and invoice records will be updated.',confirmLabel:'Update SRF number'});if(!approved)return;
        const button=dialog.querySelector('button[type="submit"]');button.disabled=true;error.textContent='';
        portalRpc.withSuccessHandler(function(result){if(!result?.success){button.disabled=false;error.textContent=result?.message || 'Unable to update SRF number.';return;}dialog.close();srfNumberRecords=result.records || [];renderSrfNumbers();alert('SRF number updated to '+value+'.');}).withFailureHandler(function(){button.disabled=false;error.textContent='Unable to contact the server.';}).updateSrfNumber({id:record.id,revision:record.revision,oldNo:record.srfNo,newNo:value},getSessionToken());
      };
      dialog.showModal();dialog.querySelector('#srfNumberNew').focus();
    }
    function changeReferencePage(delta) {referencePage+=delta;renderReferenceData();}
    function editReferenceData(id) {
      const r=referenceRecords.find(x=>x.id===id) || {id:0,name:'',code:'',quotationType:'',scope:'',rangeModel:'',active:true};
      const instrument=referenceKind==='instrument';
      const options=(values,current)=>[...values,...(current && !values.includes(current)?[current]:[])].map(v=>`<option value="${escapeHtml(v)}" ${v===current?'selected':''}>${escapeHtml(v||'Not specified')}</option>`).join('');
      setContent(`<div class="moduleHeader"><div><h2>${id?'Edit':'Add'} ${instrument?'instrument':'state code'}</h2><p>Changes apply to new ${instrument?'quotations':'invoices'}.</p></div></div>
        <form id="referenceForm" onsubmit="saveReferenceForm(event,${r.id})"><div class="formGrid">
        ${instrument?'':`<label class="field">State code *<input id="referenceCode" inputmode="numeric" pattern="[0-9]{1,2}" maxlength="2" required value="${escapeHtml(r.code)}"></label>`}
        <label class="field">${instrument?'Instrument name':'State / union territory'} *<input id="referenceName" maxlength="200" required value="${escapeHtml(r.name)}"></label>
        ${instrument?`<label class="field">Quotation type<select id="referenceType">${options(['','Calibration','Mapping','Service','Service & Calibration','Sales','Sales & Calibration'],r.quotationType)}</select></label><label class="field">Scope<select id="referenceScope">${options(['','NABL','Non-NABL/ISO'],r.scope)}</select></label><label class="field">Range / model<input id="referenceRange" maxlength="200" value="${escapeHtml(r.rangeModel)}"></label>`:''}</div>
        <p id="referenceMessage" role="alert"></p><div class="formActions"><button class="primaryButton" type="submit">Save</button><button class="secondaryButton" type="button" onclick="renderReferenceData()">Cancel</button></div></form>`);
      document.getElementById('referenceName').focus();
    }
    function saveReferenceForm(event,id) {
      event.preventDefault(); const current=referenceRecords.find(r=>r.id===id);
      const payload={id,revision:current?.revision,active:current?.active!==false,name:document.getElementById('referenceName').value,code:document.getElementById('referenceCode')?.value || '',quotationType:document.getElementById('referenceType')?.value || '',scope:document.getElementById('referenceScope')?.value || '',rangeModel:document.getElementById('referenceRange')?.value || ''};
      const button=event.currentTarget.querySelector('button[type="submit"]'); button.disabled=true;
      portalRpc.withSuccessHandler(function(result) {if(!result?.success){button.disabled=false;document.getElementById('referenceMessage').textContent=result?.message || 'Unable to save.';return;} referenceRecords=result.records;renderReferenceData();})
        .withFailureHandler(function(){button.disabled=false;document.getElementById('referenceMessage').textContent='Unable to contact the server.';}).saveReferenceData(referenceKind,payload,getSessionToken());
    }
    async function toggleReferenceData(id) {
      const record=referenceRecords.find(r=>r.id===id);if(!record)return;
      const remove=record.active;
      if(!await confirmAction({title:(remove?'Remove ':'Restore ')+record.name+'?',message:remove?'This entry will be hidden from new documents. Existing documents will not change.':'This entry will be available for new documents again.',confirmLabel:remove?'Remove':'Restore',danger:remove}))return;
      portalRpc.withSuccessHandler(function(result){if(!result?.success){alert(result?.message || 'Unable to update.');return;}referenceRecords=result.records;renderReferenceData();})
        .withFailureHandler(function(){alert('Unable to contact the server.');}).saveReferenceData(referenceKind,{...record,active:!remove},getSessionToken());
    }

    initializeDashboardChrome();
    showDashboard();
    document.getElementById("content").setAttribute("aria-busy", "false");

    let exportReport = null;
    function openExportSummary(kind) {
      showLoading('Preparing summary', 'Loading all records for this report.');
      portalRpc.withSuccessHandler(function(result) {
        if (!result || !result.success) return showError('Summary unavailable', result && result.message || 'Unable to load report.', 'openExportSummary("'+kind+'")');
        exportReport = buildExportReport(kind, result);
        renderExportReport();
      }).withFailureHandler(function(e) { showError('Summary unavailable', e.message || 'Unable to load report.', 'openExportSummary("'+kind+'")'); }).getExportSummaryData(getSessionToken());
    }
    function buildExportReport(kind, data) {
      const norm = v => String(v || '').trim().toLowerCase().replace(/\s+/g,' ');
      const active = data.invoices.filter(i => !i.archivedAt);
      const numbers = value => (Array.isArray(value) ? value : String(value || '').split(',')).map(norm).filter(Boolean);
      const qkey = q => norm(q.quotationNo);
      const sameCustomer = (a,b) => {
        const ai=norm(a.customerId), bi=norm(b.customerId), an=norm(a.customerName), bn=norm(b.customerName);
        if (ai && bi) return ai===bi;
        return !!an && an===bn;
      };
      const customerCompatible = (a,b) => { const ai=norm(a.customerId), bi=norm(b.customerId), an=norm(a.customerName), bn=norm(b.customerName); return ai && bi ? ai===bi : an && bn ? an===bn : true; };
      const srfNums = i => numbers(i.srfNos).concat((i.sources && i.sources.srfs || []).map(s => norm(s.srfNo))).filter(Boolean);
      const invoiceQuotes = i => numbers(i.quotationNo).concat((i.sources && i.sources.quotations || []).map(q => qkey(q)), i.sources && i.sources.quotation ? [qkey(i.sources.quotation)] : []).filter(Boolean);
      const linkedSrfs = q => data.srfs.filter(s => (qkey(q) && numbers(s.quotationNo).includes(qkey(q)) && customerCompatible(q,s)) || (!s.quotationNo && numbers(q.srfNo).includes(norm(s.srfNo)) && sameCustomer(q,s)));
      const invoiceMatchesSrf = (i,s) => {
        const snapshots=(i.sources && i.sources.srfs) || [];
        if (snapshots.length) return snapshots.some(source => norm(source.srfNo)===norm(s.srfNo) && sameCustomer(source,s));
        return srfNums(i).includes(norm(s.srfNo)) && sameCustomer(i,s);
      };
      const linkedInvoices = (q, srfs) => active.filter(i => (invoiceQuotes(i).includes(qkey(q)) && customerCompatible(q,i)) || srfs.some(s => invoiceMatchesSrf(i,s)));
      const names = new Map(), ids = new Map();
      data.customers.forEach((c, index) => { [ [names,norm(c.name)], [ids,norm(c.id)] ].forEach(([map,key]) => { if (key) map.set(key, (map.get(key) || []).concat(index)); }); });
      const totals = data.customers.map(() => ({count:0,value:0}));
      let unmatchedCount=0, unmatchedValue=0;
      active.forEach(i => {
        const id=norm(i.customerId || (i.customer && (i.customer.id || i.customer.customerId)) || (i.sources && i.sources.srfs && i.sources.srfs[0] && i.sources.srfs[0].customerId));
        const name=norm(i.customerName || (i.customer && i.customer.name));
        const candidates = id && ids.has(id) ? ids.get(id) : names.get(name);
        const value=Number(i.grandTotal) || 0;
        if (candidates && candidates.length===1) { totals[candidates[0]].count++; totals[candidates[0]].value+=value; }
        else { unmatchedCount++; unmatchedValue+=value; }
      });
      let columns, rows, summary, dateColumn, valueColumn, topCustomers=[];
      if (kind==='quotation') {
        columns=['Quotation No','Date','Customer ID','Customer','Type','Status','Amount (INR)','SRF numbers','Invoice numbers','Has SRF','Has invoice','Recorded SRF reference'];
        rows=data.quotations.map(q => { const ss=linkedSrfs(q), ii=linkedInvoices(q,ss); return [q.quotationNo,q.createdAt,q.customerId,q.customerName,q.type,q.status,Number(q.grandTotal)||0,ss.map(s=>s.srfNo).join(', '),ii.map(i=>i.invoiceNo).join(', '),ss.length?'Yes':'No',ii.length?'Yes':'No',q.srfNo || '']; });
        summary=[['Total quotations',rows.length],['SRF and invoice',rows.filter(r=>r[9]==='Yes'&&r[10]==='Yes').length],['SRF only',rows.filter(r=>r[9]==='Yes'&&r[10]==='No').length],['Invoice only',rows.filter(r=>r[9]==='No'&&r[10]==='Yes').length],['Neither SRF nor invoice',rows.filter(r=>r[9]==='No'&&r[10]==='No').length],['With SRF (includes both)',rows.filter(r=>r[9]==='Yes').length],['With invoice (includes both)',rows.filter(r=>r[10]==='Yes').length],['Without SRF',rows.filter(r=>r[9]==='No').length],['Without invoice',rows.filter(r=>r[10]==='No').length]]; dateColumn=1; valueColumn=6;
      } else if (kind==='srf') {
        columns=['SRF No','Date','Quotation No','Customer ID','Customer','Type','Status','Invoice status','Devices','Invoice numbers'];
        rows=data.srfs.map(s=>[s.srfNo,s.createdAt,s.quotationNo,s.customerId,s.customerName,s.type,s.status,s.invoiceStatus,Number(s.deviceCount)||0,active.filter(i=>invoiceMatchesSrf(i,s) || (i.legacy && !srfNums(i).length && s.quotationNo && invoiceQuotes(i).includes(norm(s.quotationNo)) && sameCustomer(i,s))).map(i=>i.invoiceNo).join(', ')]);
        summary=[['Total SRFs',rows.length],...['Invoiced','Partially invoiced','Not invoiced','Needs review'].map(status=>[status,rows.filter(r=>r[7]===status).length]),['Total devices',rows.reduce((n,r)=>n+r[8],0)]];dateColumn=1;
      } else if (kind==='invoice') {
        columns=['Invoice No','Date','Customer ID','Customer','Quotation No','SRF numbers','Amount (INR)','Status','Archived at'];
        rows=data.invoices.map(i=>[i.invoiceNo,i.invoiceDate,i.customerId,i.customerName,i.quotationNo,(i.srfNos||[]).join(', '),Number(i.grandTotal)||0,i.archivedAt?'Archived':'Active',i.archivedAt||'']);
        summary=[['Total invoices',rows.length],['Active invoices',active.length],['Archived invoices',rows.length-active.length],['Active invoiced value (INR)',active.reduce((n,i)=>n+(Number(i.grandTotal)||0),0)]];dateColumn=1;valueColumn=6;
      } else {
        columns=['Customer ID','Customer','Address','SPOC','Email','Phone','GSTIN','Active invoice count','Active invoiced value (INR)'];
        rows=data.customers.map((c,i)=>[c.id,c.name,c.address,c.spocName,c.spocEmail,c.spocPhone,c.gstin,totals[i].count,totals[i].value]);
        const top=rows.filter(r=>r[7]).slice().sort((a,b)=>b[8]-a[8]);
        const customerBusiness=new Map();top.forEach(r=>{const key=norm(r[1]);if(!key)return;const current=customerBusiness.get(key)||[r[1],0];current[1]+=r[8];customerBusiness.set(key,current);});
        topCustomers=Array.from(customerBusiness.values()).sort((a,b)=>b[1]-a[1]).slice(0,5);
        summary=[['Total customers',rows.length],['Customers with matched invoices',top.length],['Matched invoiced value (INR)',top.reduce((n,r)=>n+r[8],0)],['Unmatched or ambiguous invoices',unmatchedCount],['Unmatched or ambiguous value (INR)',unmatchedValue]];
      }
      const quarters={};
      if (kind==='customer') active.forEach(i=>{const d=new Date(i.invoiceDate);if(!i.invoiceDate || isNaN(d))return; const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'numeric'}).formatToParts(d);const year=parts.find(x=>x.type==='year').value,month=+parts.find(x=>x.type==='month').value,key=year+' Q'+Math.ceil(month/3);if(!quarters[key])quarters[key]=[0,0];quarters[key][0]++;quarters[key][1]+=Number(i.grandTotal)||0;});
      if (dateColumn!==undefined) rows.forEach(r=>{ if(kind==='invoice' && r[7]==='Archived')return; const d=new Date(r[dateColumn]); if(!r[dateColumn] || isNaN(d))return; const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'numeric'}).formatToParts(d); const year=parts.find(x=>x.type==='year').value, month=+parts.find(x=>x.type==='month').value; const key=year+' Q'+Math.ceil(month/3); if(!quarters[key]) quarters[key]=[0,0]; quarters[key][0]++; if(valueColumn!==undefined)quarters[key][1]+=Number(r[valueColumn])||0; });
      const unresolvedSrfReferences = kind==='quotation' ? data.quotations.filter(q => numbers(q.srfNo).some(no => !data.srfs.some(s => norm(s.srfNo)===no && (numbers(s.quotationNo).includes(qkey(q)) || (!s.quotationNo && sameCustomer(q,s)))))).length : 0;
      return {kind, columns, rows, summary, topCustomers, unresolvedSrfReferences, quarters:Object.entries(quarters).sort((a,b)=>a[0].localeCompare(b[0])).map(([q,v])=>[q,...v]), hasValue:valueColumn!==undefined || kind==='customer'};
    }
    function renderExportReport() {
      const r=exportReport, title={quotation:'Quotations',srf:'SRFs',invoice:'Invoices',customer:'Customers'}[r.kind];
      const back={quotation:'loadQuotations()',srf:'loadSRF()',invoice:'loadInvoices()',customer:'loadCustomersModule()'}[r.kind];
      const max=Math.max(1,...r.quarters.map(q=>q[1]));
      const palette = ['#eef2ff|#3730a3','#e8f8ef|#166534','#eaf4ff|#1d4ed8','#fff4e5|#9a3412','#fff0f1|#9f1239','#eef7ff|#075985','#f3eefe|#6b21a8','#fff7ed|#9a3412','#fff1f2|#9f1239'];
      const cards = r.summary.map(([label,value],index) => { const [bg,ink]=palette[index%palette.length].split('|'); return `<div style="background:${bg};color:${ink};border:1px solid ${ink}30;border-radius:12px;padding:14px 16px;min-width:165px;flex:1"><small style="font-weight:700">${escapeHtml(label)}</small><div style="font-size:23px;font-weight:800;margin-top:5px">${escapeHtml(typeof value==='number'?((label.includes('(INR)') || (r.kind==='customer' && index>=6)) ? formatCurrency(value) : value.toLocaleString('en-IN')):value)}</div></div>`; }).join('');
      setContent(`<div class="panelHeader"><div><h2>${title} summary</h2><p>All records · refreshed when opened · amounts include tax. Active invoices only in business totals.</p></div><div class="panelActions"><button class="secondaryButton compactButton" onclick="${back}">Back</button><button class="primaryButton compactButton" onclick="downloadExportReport(event)">Download Excel</button></div></div><div class="filterPanel"><h3>Summary</h3><div style="display:flex;flex-wrap:wrap;gap:12px">${cards}</div>${r.kind==='quotation'?`<p>The four status categories add up to the total. The “with” and “without” totals overlap those categories. Active invoices only.${r.unresolvedSrfReferences ? ` ${r.unresolvedSrfReferences} quotations have an SRF reference that could not be matched confidently; review the source records.` : ''}</p>`:''}${r.kind==='customer'?'<p>Invoices are matched by unique customer ID, then unique customer name. Ambiguous or unmatched invoices are excluded from rankings.</p>':''}</div>${r.kind==='customer'?`<div class="filterPanel customerTopReport"><h3>Top 5 customers (invoiced value)</h3><p>Customer names are combined; amounts include tax and matched active invoices.</p><div class="tableWrap"><table><thead><tr><th>Customer name</th><th>Total invoice value</th></tr></thead><tbody>${r.topCustomers.map(([name,value])=>`<tr><td>${escapeHtml(name)}</td><td>₹${escapeHtml(formatCurrency(value))}</td></tr>`).join('')||'<tr><td colspan="2">No matched invoices.</td></tr>'}</tbody></table></div></div>`:''}${r.quarters.length?`<div class="filterPanel"><h3>Quarterly activity</h3><p>Calendar quarters in India time; bars show record count.</p>${r.quarters.map(q=>`<div style="display:flex;align-items:center;gap:10px;margin:8px 0"><span style="min-width:75px">${escapeHtml(q[0])}</span><div style="height:16px;background:#6551ae;border-radius:5px;width:${Math.max(2,q[1]/max*60)}%"></div><strong>${q[1]}</strong>${r.hasValue?`<span>₹${formatCurrency(q[2])}</span>`:''}</div>`).join('')}</div>`:''}<div class="tableWrap"><table><thead><tr>${r.columns.map(c=>`<th>${escapeHtml(c)}</th>`).join('')}</tr></thead><tbody>${r.rows.map(row=>`<tr>${row.map(v=>`<td>${escapeHtml(v == null?'':String(v))}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${r.columns.length}">No records found.</td></tr>`}</tbody></table></div>`);
    }
    async function createExportWorkbook(r) {
      const workbook = new ExcelJS.Workbook();
      workbook.creator = 'BLR Calibration Service Hub';
      workbook.created = new Date();
      const title = {quotation:'Quotations',srf:'Service Request Forms',invoice:'Invoices',customer:'Customers'}[r.kind];
      const palette = [['EEF2FF','3730A3'],['E8F8EF','166534'],['EAF4FF','1D4ED8'],['FFF4E5','9A3412'],['FFF0F1','9F1239'],['EEF7FF','075985'],['F3EEFE','6B21A8'],['FFF7ED','9A3412'],['FFF1F2','9F1239']];
      const fill = color => ({type:'pattern',pattern:'solid',fgColor:{argb:'FF'+color}});
      const header = (sheet, text, endColumn) => {
        sheet.mergeCells(1,1,1,endColumn); const c=sheet.getCell(1,1); c.value=text;
        c.font={name:'Calibri',size:19,bold:true,color:{argb:'FFFFFFFF'}};c.fill=fill('312E81');c.alignment={vertical:'middle'};sheet.getRow(1).height=36;
        sheet.mergeCells(2,1,2,endColumn); const sub=sheet.getCell(2,1);sub.value='BLR Calibration Service Hub  •  All records  •  Generated '+new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'});sub.font={name:'Calibri',size:10,color:{argb:'FF64748B'}};sheet.getRow(2).height=22;
      };
      const summary=workbook.addWorksheet('Summary',{views:[{showGridLines:false}]});
      summary.columns=Array.from({length:9},()=>({width:17}));header(summary,title+' summary',9);
      r.summary.forEach(([label,value],index)=>{
        const top=4+Math.floor(index/3)*3, left=1+(index%3)*3, [bg,ink]=palette[index%palette.length];
        summary.mergeCells(top,left,top,left+2);summary.mergeCells(top+1,left,top+1,left+2);
        const labelCell=summary.getCell(top,left),valueCell=summary.getCell(top+1,left);
        labelCell.value=label;valueCell.value=value;labelCell.font={name:'Calibri',size:10,bold:true,color:{argb:'FF'+ink}};valueCell.font={name:'Calibri',size:19,bold:true,color:{argb:'FF'+ink}};
        for(let row=top;row<=top+1;row++)for(let col=left;col<=left+2;col++)summary.getCell(row,col).fill=fill(bg);
        labelCell.alignment={vertical:'middle',wrapText:true,indent:1};valueCell.alignment={vertical:'middle',indent:1};summary.getRow(top).height=27;summary.getRow(top+1).height=30;
        if(typeof value==='number') valueCell.numFmt=(label.includes('(INR)') || (r.kind==='customer' && index>=6))?'#,##0.00':'#,##0';
      });
      const noteRow=5+Math.ceil(r.summary.length/3)*3;
      let notes='All records. Invoiced values include tax and exclude archived invoices.';
      if(r.kind==='quotation')notes+=' The four status categories add up to the total; with/without totals overlap. '+(r.unresolvedSrfReferences||0)+' quotations have at least one recorded SRF reference that could not be matched confidently.';
      if(r.kind==='customer')notes+=' Invoices are matched by unique customer ID, then unique name; matched customer names are combined. Ambiguous and unmatched invoices are excluded.';
      summary.mergeCells(noteRow,1,noteRow,9);summary.getCell(noteRow,1).value=notes;summary.getCell(noteRow,1).font={name:'Calibri',size:10,color:{argb:'FF475569'}};summary.getCell(noteRow,1).alignment={wrapText:true,vertical:'top'};summary.getRow(noteRow).height=42;
      if(r.kind==='customer') {
        const start=noteRow+3;summary.mergeCells(start,1,start,9);summary.getCell(start,1).value='Top 5 customers (invoiced value)';summary.getCell(start,1).font={name:'Calibri',bold:true,size:14,color:{argb:'FF312E81'}};
        summary.mergeCells(start+1,1,start+1,6);summary.mergeCells(start+1,7,start+1,9);
        summary.getCell(start+1,1).value='Customer name';summary.getCell(start+1,7).value='Total invoice value (INR)';
        for(let col=1;col<=9;col++){const cell=summary.getCell(start+1,col);cell.fill=fill('E0E7FF');cell.font={bold:true,color:{argb:'FF312E81'}};}
        r.topCustomers.forEach(([name,value],i)=>{let row=start+2+i;summary.mergeCells(row,1,row,6);summary.mergeCells(row,7,row,9);summary.getCell(row,1).value=name;summary.getCell(row,7).value=value;summary.getCell(row,7).numFmt='#,##0.00';summary.getRow(row).height=22;if(i%2===0)for(let col=1;col<=9;col++)summary.getCell(row,col).fill=fill('F5F7FC');});
        if(!r.topCustomers.length)summary.getCell(start+2,1).value='No matched invoices.';
      }
      if(r.quarters.length){
        const quarter=workbook.addWorksheet('Quarterly',{views:[{showGridLines:false,state:'frozen',ySplit:4}]});quarter.columns=[{width:19},{width:14},{width:20},...Array.from({length:20},()=>({width:2.7}))];header(quarter,'Quarterly activity',23);
        const h=quarter.getRow(4);h.values=['Calendar quarter','Count',r.hasValue?'Value (INR)':'','Activity (record count)'];h.height=24;
        for(let col=1;col<=23;col++){h.getCell(col).fill=fill('E0E7FF');h.getCell(col).font={bold:true,color:{argb:'FF312E81'}};}
        const max=Math.max(1,...r.quarters.map(q=>q[1]));
        r.quarters.forEach((q,i)=>{const row=quarter.getRow(5+i);row.values=[q[0],q[1],r.hasValue?q[2]:''];row.height=20;row.getCell(3).numFmt='#,##0.00';const bar=Math.round(q[1]/max*20);for(let col=4;col<24;col++)row.getCell(col).fill=fill(col-4<bar?'6551AE':'F1F5F9');});
        const note=quarter.getCell(6+r.quarters.length,1);note.value='Calendar quarters in India time. The bar represents the number of records.';note.font={italic:true,color:{argb:'FF64748B'}};
        const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=520;const ctx=canvas.getContext('2d');
        if(ctx){
          ctx.fillStyle='#ffffff';ctx.fillRect(0,0,1200,520);ctx.fillStyle='#312e81';ctx.font='bold 27px Arial';ctx.fillText(r.kind==='customer'?'Quarterly invoiced value':'Quarterly record count',55,48);
          const values=r.quarters.map(q=>r.kind==='customer'?q[2]:q[1]), maxValue=Math.max(1,...values), left=85, top=85, height=325, width=1060;
          ctx.font='16px Arial';ctx.textAlign='right';for(let step=0;step<=4;step++){const y=top+height-step*height/4;ctx.strokeStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(left+width,y);ctx.stroke();ctx.fillStyle='#64748b';ctx.fillText(Math.round(maxValue*step/4).toLocaleString('en-IN'),left-12,y+5);}
          const slot=width/r.quarters.length, barWidth=Math.min(70,slot*.62);r.quarters.forEach((q,i)=>{const x=left+slot*i+(slot-barWidth)/2, barHeight=values[i]/maxValue*height;ctx.fillStyle='#6551ae';ctx.fillRect(x,top+height-barHeight,barWidth,barHeight);ctx.save();ctx.translate(x+barWidth/2,top+height+20);ctx.rotate(-Math.PI/4);ctx.textAlign='right';ctx.fillStyle='#475569';ctx.font='15px Arial';ctx.fillText(q[0],0,0);ctx.restore();});
          const image=workbook.addImage({base64:canvas.toDataURL('image/png'),extension:'png'});quarter.addImage(image,{tl:{col:0,row:8+r.quarters.length},ext:{width:900,height:390}});
        }
      }
      const records=workbook.addWorksheet('Records',{views:[{state:'frozen',ySplit:1}]});
      records.columns=r.columns.map((column,i)=>({width:Math.min(45,Math.max(16,column.length+4,i===3?30:0))}));records.addRow(r.columns);
      const h=records.getRow(1);h.height=28;h.eachCell(cell=>{cell.fill=fill('312E81');cell.font={name:'Calibri',bold:true,color:{argb:'FFFFFFFF'}};cell.alignment={vertical:'middle',wrapText:true};});
      r.rows.forEach((values,index)=>{const row=records.addRow(values.map(value=>value == null?'':value));row.eachCell({includeEmpty:true},cell=>{cell.font={name:'Calibri',size:10,color:{argb:'FF1E293B'}};cell.alignment={vertical:'top',wrapText:false};if(index%2===1)cell.fill=fill('F5F7FC');if(typeof cell.value==='number')cell.numFmt='#,##0.00';});});
      records.autoFilter={from:{row:1,column:1},to:{row:1,column:r.columns.length}};
      return workbook;
    }
    function summaryExportFilename(kind, now = new Date()) {
      const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(now).filter(part=>part.type!=='literal').map(part=>[part.type,part.value]));
      return `${kind}-summary-${parts.year}-${parts.month}-${parts.day}_${parts.hour}-${parts.minute}-${parts.second}.xlsx`;
    }
    async function downloadExportReport(event) {
      const button=event && event.currentTarget; if(button){button.disabled=true;button.textContent='Preparing Excel…';}
      try {
        if(!window.ExcelJS) await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/vendor/exceljs.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('Excel library could not be loaded.'));document.head.appendChild(script);});
        const workbook=await createExportWorkbook(exportReport), data=await workbook.xlsx.writeBuffer();
        const url=URL.createObjectURL(new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
        const link=document.createElement('a');link.href=url;link.download=summaryExportFilename(exportReport.kind);document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      } catch(error) { alert('Unable to create Excel report: '+(error.message || 'Unknown error')); }
      finally {if(button){button.disabled=false;button.textContent='Download Excel';}}
    }
