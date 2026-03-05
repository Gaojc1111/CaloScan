// Code scaffolded by goctl. Safe to edit.
// goctl 1.9.2

package logic

import (
	"context"

	"github.com/gaojc1111/CaloScan/internal/svc"
	"github.com/gaojc1111/CaloScan/internal/types"

	"github.com/zeromicro/go-zero/core/logx"
)

type CaloScanLogic struct {
	logx.Logger
	ctx    context.Context
	svcCtx *svc.ServiceContext
}

func NewCaloScanLogic(ctx context.Context, svcCtx *svc.ServiceContext) *CaloScanLogic {
	return &CaloScanLogic{
		Logger: logx.WithContext(ctx),
		ctx:    ctx,
		svcCtx: svcCtx,
	}
}

func (l *CaloScanLogic) CaloScan(req *types.Request) (resp *types.Response, err error) {
	// todo: add your logic here and delete this line

	return
}
