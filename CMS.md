# Үндсэн вебийн CMS

Удирдлагын хэсэг: `/admin/`

## Локал ажиллуулах

Хоёр терминал нээнэ:

```powershell
python -m http.server 4173
```

```powershell
npx decap-server
```

Дараа нь `http://localhost:4173/admin/` хаягаар орно. `local_backend: true` тохиргоо нь засварыг шууд `content/site.json` файлд хадгална.

## Netlify дээр идэвхжүүлэх

1. Төслийг GitHub эсвэл GitLab repository-д байршуулна.
2. Repository-г Netlify сайттай холбоно.
3. Netlify Identity болон Git Gateway-г идэвхжүүлнэ.
4. Registration тохиргоог `Invite only` болгоно.
5. Identity-ийн и-мэйл загвар дахь `{{ siteURL }}/#...` холбоосуудыг `{{ siteURL }}/admin/#...` болгон тохируулна.
6. Identity хэсгээс редакторын и-мэйлд урилга илгээнэ.
7. Байршуулсан сайтын `/admin/` хаягаар нэвтэрнэ.

Монгол контент `content/site.json`, Англи контент `content/site-en.json` файлд хадгалагдана. CMS дотор `Үндсэн мэдээлэл` болон `Англи мэдээлэл` гэсэн хоёр entry-г тусад нь засна. Upload хийсэн зураг болон PDF файл `assets/uploads/` дотор хадгалагдана.
