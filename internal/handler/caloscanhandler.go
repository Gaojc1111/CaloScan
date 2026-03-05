// Code scaffolded by goctl. Safe to edit.
// goctl 1.9.2

package handler

import (
	"net/http"

	"github.com/gaojc1111/CaloScan/internal/logic"
	"github.com/gaojc1111/CaloScan/internal/svc"
	"github.com/gaojc1111/CaloScan/internal/types"
	"github.com/zeromicro/go-zero/rest/httpx"
)

func CaloScanHandler(svcCtx *svc.ServiceContext) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req types.Request
		if err := httpx.Parse(r, &req); err != nil {
			httpx.ErrorCtx(r.Context(), w, err)
			return
		}

		l := logic.NewCaloScanLogic(r.Context(), svcCtx)
		resp, err := l.CaloScan(&req)
		if err != nil {
			httpx.ErrorCtx(r.Context(), w, err)
		} else {
			httpx.OkJsonCtx(r.Context(), w, resp)
		}
	}
}
